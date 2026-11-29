import { connection } from "next/server";
import { Suspense } from "react";

async function fetchHelloMessage(backendUrl: string): Promise<string> {
  const url = `${backendUrl.replace(/\/+$/, "")}/hello`;

  try {
    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      return `Backend returned status ${response.status}`;
    }

    return await response.text();
  } catch {
    return `Failed to reach backend at ${backendUrl}`;
  }
}

async function HelloMessage() {
  await connection();
  const message = await fetchHelloMessage(process.env.BACKEND_URL);

  return <p>{message}</p>;
}

export default function Home() {
  return (
    <main className="p-8 font-mono">
      <Suspense fallback={<p>Loading...</p>}>
        <HelloMessage />
      </Suspense>
    </main>
  );
}
