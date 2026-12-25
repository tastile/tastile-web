"use client";

import {
  defaultExportFilename,
  downloadBlob,
  filenameFromContentDisposition,
  isDeleteConfirmationMet,
} from "@/shared/lib/account-data";
import { useTranslation } from "@/shared/i18n/use-translation";
import { Alert, Button, Divider, Modal, TextInput } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { AlertCircle, Download, Trash2 } from "lucide-react";
import { useState } from "react";

const EXPORT_ENDPOINT = "/api/account/export";
const DELETE_ENDPOINT = "/api/account/delete";
const LOGOUT_URL = "/auth/logout";

type Notice = { tone: "success" | "error"; text: string } | null;

interface AccountDataSectionProps {
  /** Called after a successful account deletion. Defaults to the
   *  `/auth/logout` sign-out redirect; injectable for tests. */
  onDeleted?: () => void;
}

export function AccountDataSection({ onDeleted }: AccountDataSectionProps = {}) {
  const { t } = useTranslation();
  const [exporting, setExporting] = useState(false);
  const [exportNotice, setExportNotice] = useState<Notice>(null);
  const [confirmText, setConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleteModalOpen, { open: openDeleteModal, close: closeDeleteModal }] =
    useDisclosure(false);

  const confirmMet = isDeleteConfirmationMet(confirmText);

  async function handleExport() {
    setExporting(true);
    setExportNotice(null);
    try {
      const response = await fetch(EXPORT_ENDPOINT, {
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!response.ok) {
        setExportNotice({ tone: "error", text: t("account.data.exportError") });
        return;
      }
      const blob = await response.blob();
      const filename =
        filenameFromContentDisposition(
          response.headers.get("content-disposition"),
        ) ?? defaultExportFilename();
      downloadBlob(blob, filename);
      setExportNotice({ tone: "success", text: t("account.data.exportDone") });
    } catch {
      setExportNotice({ tone: "error", text: t("account.data.exportError") });
    } finally {
      setExporting(false);
    }
  }

  function openDeleteConfirm() {
    setConfirmText("");
    setDeleteError(null);
    openDeleteModal();
  }

  async function handleDelete() {
    if (!confirmMet || deleting) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      const response = await fetch(DELETE_ENDPOINT, {
        method: "DELETE",
        credentials: "same-origin",
      });
      if (!response.ok) {
        setDeleteError(t("account.data.deleteError"));
        return;
      }
      closeDeleteModal();
      // The core owner is tombstoned; end every local session so the
      // user lands on a clean signed-out state.
      if (onDeleted) {
        onDeleted();
      } else {
        window.location.assign(LOGOUT_URL);
      }
    } catch {
      setDeleteError(t("account.data.deleteError"));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="flex items-center gap-3">
          <Download className="size-5 text-foreground-muted" aria-hidden="true" />
          <h3 className="font-semibold text-foreground">{t("account.data.exportHeading")}</h3>
        </div>
        <p className="text-sm text-foreground-muted">{t("account.data.exportDescription")}</p>
        {exportNotice && (
          <Alert
            className={`rounded-md px-4 py-3 text-sm ${
              exportNotice.tone === "success"
                ? "bg-success/10 text-success"
                : "bg-danger/10 text-danger"
            }`}
            color={exportNotice.tone === "success" ? "green" : "red"}
            title={exportNotice.text}
            icon={<AlertCircle className="size-4" />}
          />
        )}
        <Button
          variant="default"
          leftSection={<Download className="size-4" aria-hidden="true" />}
          loading={exporting}
          onClick={() => void handleExport()}
        >
          {exporting ? t("account.data.exporting") : t("account.data.exportButton")}
        </Button>
      </section>

      <section className="space-y-3">
        <Divider />
        <div className="flex items-center gap-3">
          <Trash2 className="size-5 text-danger" aria-hidden="true" />
          <h3 className="font-semibold text-danger">{t("account.data.deleteHeading")}</h3>
        </div>
        <p className="text-sm text-foreground-muted">{t("account.data.deleteDescription")}</p>
        <Button color="red" variant="outline" onClick={openDeleteConfirm}>
          {t("account.data.deleteButton")}
        </Button>
      </section>

      <Modal
        opened={deleteModalOpen}
        onClose={deleting ? () => undefined : closeDeleteModal}
        title={t("account.data.deleteModalTitle")}
        centered
      >
        <div className="space-y-4">
          <p className="text-sm text-foreground-muted">{t("account.data.deleteModalBody")}</p>
          {deleteError && (
            <Alert
              className="rounded-md px-4 py-3 text-sm bg-danger/10 text-danger"
              color="red"
              title={deleteError}
              icon={<AlertCircle className="size-4" />}
            />
          )}
          <TextInput
            label={t("account.data.deleteConfirmLabel")}
            description={t("account.data.deleteConfirmHint")}
            value={confirmText}
            onChange={(event) => setConfirmText(event.currentTarget.value)}
            placeholder="DELETE"
            autoComplete="off"
            data-testid="account-delete-confirm-input"
          />
          <div className="flex justify-end gap-2">
            <Button variant="default" onClick={closeDeleteModal} disabled={deleting}>
              {t("common.cancel")}
            </Button>
            <Button
              color="red"
              loading={deleting}
              disabled={!confirmMet}
              onClick={() => void handleDelete()}
              data-testid="account-delete-confirm-button"
            >
              {deleting ? t("account.data.deleting") : t("account.data.deleteConfirmButton")}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
