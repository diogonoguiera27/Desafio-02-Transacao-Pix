"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";

interface PixResponse {
  id: string;
  status: string;
  pixCode: string;
  qrCodeImage: string;
}

export default function PixPage() {
  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState<PixResponse | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;

    const formData = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      document: (form.elements.namedItem("document") as HTMLInputElement).value,
      amount: (form.elements.namedItem("amount") as HTMLInputElement).value,
      description: (form.elements.namedItem("description") as HTMLInputElement).value,
    };

    const res = await fetch("/api/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data: PixResponse = await res.json();

    
    
    if (data && data.qrCodeImage) {
      setResponseData(data);
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 flex flex-col items-center">

      
      
      <div className="w-full max-w-lg bg-white shadow-xl rounded-xl p-8 border border-gray-200">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">
          Gerar PIX
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            name="name"
            placeholder="Nome do comprador"
            required
            className="border rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 
                       focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            name="document"
            placeholder="CPF (somente números)"
            required
            className="border rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 
                       focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            name="amount"
            placeholder="Valor (ex: 10.00)"
            required
            className="border rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 
                       focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            name="description"
            placeholder="Descrição"
            required
            className="border rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 
                       focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 text-white font-semibold rounded-lg transition shadow 
              ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}
            `}
          >
            {loading ? "Gerando PIX..." : "Gerar PIX"}
          </button>
        </form>
      </div>

     
     
      {responseData && responseData.qrCodeImage && (
        <div className="w-full max-w-lg bg-white shadow-xl rounded-xl p-8 border border-gray-200 mt-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Resultado da Transação
          </h2>

          
          
          <div className="flex justify-center mb-6">
            <div className="border bg-white rounded-lg p-4 shadow-md">
              <Image
                src={responseData.qrCodeImage}
                alt="QR Code do PIX"
                width={260}
                height={260}
                className="rounded-md"
              />
            </div>
          </div>


          <p className="font-semibold text-gray-900 mb-1">Código PIX (Copia e Cola):</p>

          <textarea
            rows={4}
            readOnly
            value={responseData.pixCode}
            className="w-full border rounded-lg p-3 resize-none outline-none text-gray-900 
                       placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
          />

          
          
          <div className="mt-5 space-y-1 text-gray-900">
            <p><strong>ID:</strong> {responseData.id}</p>
            <p><strong>Status:</strong> {responseData.status}</p>
          </div>
        </div>
      )}
    </div>
  );
}
