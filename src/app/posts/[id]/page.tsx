//ask sir about this one...

interface PageProps {
  params: { id: string }
}

export async function generateStaticParams() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
  )
  const posts = await res.json()

  return posts.slice(0,10).map((post: any) => ({
    id: post.id.toString()
  }))
}

export default async function PostPage({ params }: PageProps) {

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params.id}`
  )

  const post = await res.json()

  return (
    <div className="space-y-4">
      <a href="/posts" className="text-blue-500">
        ← Back to Posts
      </a>

      <h1 className="text-3xl font-bold">{post.title}</h1>

      <p>{post.body}</p>

      <p className="text-gray-500">
        Author ID: {post.userId}
      </p>
    </div>
  )
}