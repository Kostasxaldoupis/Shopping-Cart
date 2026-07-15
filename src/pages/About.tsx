export function About() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-6 text-4xl font-bold">About This Project</h1>

      <div className="rounded-lg bg-white p-8 shadow-md">
        <p className="mb-4 text-gray-700">
          This website was created as an educational project to explore modern
          web development and e-commerce concepts. It demonstrates how a
          shopping cart application works from browsing products to completing
          a checkout process.
        </p>

        <p className="mb-4 text-gray-700">
          The project is intended to help learn technologies such as React,
          routing, state management, API integration, payment processing,
          and responsive design.
        </p>

        <p className="text-gray-700">
          While the application simulates a real online store, it is built for
          learning purposes and does not represent a commercial business.
        </p>
      </div>

      <div className="mt-8 rounded-lg border-l-4 border-blue-600 bg-blue-50 p-6">
        <h2 className="mb-2 text-xl font-semibold text-blue-800">
          Educational Notice
        </h2>

        <p className="text-blue-700">
          This is an educational website created to practice full-stack web
          development. Any payment functionality uses sandbox/test environments,
          and no real purchases or financial transactions are intended.
        </p>
      </div>
    </div>
  )
}