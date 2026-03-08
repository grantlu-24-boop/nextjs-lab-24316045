async function getPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    { next: { revalidate: 60 } }
  )

  return res.json()
}

export default async function PostsPage() {
  const posts = await getPosts()

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Posts</h1>

      <ul className="space-y-4">
        {posts.slice(0,10).map((post: any) => (
          <li key={post.id} className="border p-4 rounded">
            <a href={`/posts/${post.id}`}>
              <h2 className="font-bold text-lg">{post.title}</h2>
            </a>
            <p className="text-gray-600">
              {post.body.substring(0,80)}...
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}