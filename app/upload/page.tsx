import type { Metadata } from "next";
import Uploader from "@/components/Uploader";

export const metadata: Metadata = { title: "Upload data · Frido OpsWatch" };

export default function UploadPage() {
  return <Uploader />;
}
