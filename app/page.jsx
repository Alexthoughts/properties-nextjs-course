import Link from "next/link";

const HomePage = () => {
  return (
    <div>
      <h1 className="text-2xl font-poppins">Welcome</h1>
      <Link href={{ pathname: "properties", query: { name: "test" } }}>Properties</Link>
    </div>
  );
};

export default HomePage;
