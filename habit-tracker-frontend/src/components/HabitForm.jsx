import { useState } from "react";

function HabitForm({ onHabitCreated }) {
    const [title,setTitle] = useState('');
    const [desc,setDesc] = useState('');
    const [freq,setFreq] = useState("Daily");

    const handleSubmit = async(e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        try{
            const res = await api.post('http://localhost/api/habits',{
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({title, description:desc, frequency:freq})
            });

            if(res.ok) {
                setTitle("");
                setDesc("");
                setFreq("daily");
                onHabitCreated();
            }
            else {
                console.error("Failed to add habit");
            }
        } catch(err) {
            console.error(err);
        }
    };

    return(
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-md mb-4">
            <h2 className="text-xl font-semibold mb-2">Add New Habit</h2>

            <input type="text" placeholder="Habit Name" value={title} onChange={(e) => setTitle(e.target.value)} 
                className="w-full p-2 border rounded mb-2"  required
            />

            <textarea placeholder="Description" className="w-full p-2 border rounded mb-2"
                value={desc} onChange={(e) => setDesc(e.target.value)}
            />

            <select value={freq} onChange={(e) => setFreq(e.target.value)}
                className="w-full p-2 border rounded mb-2"
            >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
            </select>

            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Add Habit
            </button>
        </form> 
    )

}

export default HabitForm;