"use server";

export async function convertPdf(formData: FormData) {
  const res = await fetch("http://backend:8000/pdf/division", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("PDF変換に失敗");
  }

  return await res.arrayBuffer();
}
