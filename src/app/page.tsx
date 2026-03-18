export default function Home() {
  const query = `query ProductList {
  productTypes
  productStatuses
  products(filter: { type: cpu, page: 1, pageSize: 20 }) {
    items {
      id
      name
      type
      status
    }
    total
  }
}`;

  const mutation = `mutation UpsertProduct {
  upsertProduct(
    input: {
      type: cpu
      status: active
      name: "Ryzen 7 7800X3D"
      slug: "ryzen-7-7800x3d"
      brand: "AMD"
      sku: "CPU-001"
      price: 389
      stockQty: 10
      currency: "USD"
      tags: ["cpu", "gaming"]
      specs: { socket: "AM5", cores: 8 }
      compatibility: { supportedMemoryTypes: ["DDR5"] }
    }
  ) {
    success
    message
  }
}`;

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 py-16 text-zinc-950 dark:bg-black dark:text-zinc-50">
      <div className="w-full max-w-4xl space-y-8 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Backend
          </p>
          <h1 className="text-4xl font-semibold tracking-tight">
            Next.js GraphQL product API starter
          </h1>
          <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
            The backend now keeps only clear GraphQL enums, typeDefs, inputs,
            and resolver placeholders. There is no seed data in the API layer.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <section className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
            <h2 className="text-lg font-semibold">Endpoint</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Send requests to `http://localhost:3000/api/graphql`
            </p>
          </section>

          <section className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
            <h2 className="text-lg font-semibold">Query Example</h2>
            <pre className="mt-2 overflow-x-auto rounded-xl bg-zinc-100 p-4 text-sm dark:bg-zinc-900">
              <code>{query}</code>
            </pre>
          </section>

          <section className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800">
            <h2 className="text-lg font-semibold">Mutation Example</h2>
            <pre className="mt-2 overflow-x-auto rounded-xl bg-zinc-100 p-4 text-sm dark:bg-zinc-900">
              <code>{mutation}</code>
            </pre>
          </section>
        </div>
      </div>
    </main>
  );
}
