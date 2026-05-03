import React, { useState } from 'react'

const App = () => {
    // ১. স্টেট ডিক্লেয়ারেশন
    const [todo, setTodo] = useState(""); // ইনপুট বক্সের জন্য
    const [todoList, setTodoList] = useState([]); // পুরো লিস্টের জন্য

    // ২. নতুন Todo যোগ করার ফাংশন
    const handleAddTodo = () => {
        if (todo.trim() !== "") {
            // আগের লিস্টের সাথে নতুন অবজেক্ট যোগ করা
            setTodoList([...todoList, { id: Date.now(), text: todo }]);
            setTodo(""); // ইনপুট বক্স খালি করা
        }
    };

    // ৩. Todo ডিলিট করার ফাংশন
    const deleteTodo = (id) => {
        todoList.filter(item => item.id !== id)
        // const updatedList = todoList.filter(item => item.id !== id);
        // setTodoList(updatedList);
    };

    const handleInputChange = (e) => {
        setTodo(e.target.value);
    }
    return (
        <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-6">
            <div className="w-full max-w-lg">

                <h1 className="text-white text-4xl font-black mb-8 text-center tracking-tight">
                    TODO <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">LIST</span>
                </h1>

                {/* ইনপুট এবং বাটন */}
                <div className="flex flex-col sm:flex-row gap-3 mb-10">
                    <input
                        type="text"
                        placeholder="Add a new task..."
                        className="flex-1 bg-white/5 border border-white/10 p-4 rounded-2xl text-white outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all placeholder:text-gray-500"
                        onChange={handleInputChange}
                        value={todo}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()} // এন্টার চাপলে অ্যাড হবে
                    />
                    <button
                        onClick={handleAddTodo}
                        className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-emerald-500/20"
                    >
                        Add
                    </button>
                </div>

                {/* লিস্ট ডিসপ্লে */}
                <div className="space-y-3">
                    {todoList.map((item) => (
                        <div
                            key={item.id}
                            className="flex justify-between items-center p-4 bg-white/5 border border-white/10 rounded-2xl group hover:bg-white/10 transition-all"
                        >
                            <span className="text-gray-200">{item.text}</span>
                            <button
                                onClick={() => deleteTodo(item.id)}
                                className="text-red-400 hover:text-red-500 font-bold px-3 py-1 rounded-lg transition-colors"
                            >
                                Delete
                            </button>
                        </div>
                    ))}
                </div>

                {todoList.length === 0 && (
                    <p className="text-gray-500 text-center mt-10">No tasks today!</p>
                )}
            </div>
        </div>
    )
}

export default App