import PostList from "./components/PostList";
import PostForm from "./components/PostForm";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Mentisprep Posts</h1>
        <PostForm />
        <PostList />
      </div>
    </div>
  );
}

export default App;