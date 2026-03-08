import { revalidatePath } from "next/cache"

async function submitForm(formData: FormData) {
  'use server'

  const name = formData.get("name")
  const email = formData.get("email")
  const message = formData.get("message")

  console.log({ name, email, message })

  revalidatePath("/contact")
}

export default function ContactPage() {
  return (
    <form action={submitForm} className="space-y-4 max-w-md">

      <input
        name="name"
        placeholder="Name"
        className="border p-2 w-full"
      />

      <input
        name="email"
        placeholder="Email"
        className="border p-2 w-full"
      />

      <textarea
        name="message"
        placeholder="Message"
        className="border p-2 w-full"
      />

      <button className="bg-blue-500 text-white px-4 py-2">
        Send
      </button>

    </form>
  )
}
