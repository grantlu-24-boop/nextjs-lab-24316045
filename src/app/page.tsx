import Hello from "./components/Hello";
import UserCard from "./components/UserCard";
import Counter from "./components/Counter"

export default function Home() {
  return (
    <main className="p-6">
      <Hello /> 
      <UserCard name="One" role="Artist" />
      <UserCard name="Two" role="Dancer" />
      <Counter />

    </main>
  );
}