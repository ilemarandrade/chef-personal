export type UploadError = "type" | "size";

export interface PendingImage {
  file: File;
  url: string;
}
