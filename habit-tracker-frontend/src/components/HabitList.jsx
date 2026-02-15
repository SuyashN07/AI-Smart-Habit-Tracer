import { useEffect,useState } from "react";
import api from '../services/axios';

function HabitList({ reloadTrigger }) {
    const [habits, setHabits] = useState([]);

    useEffect(() => {
        const fetchHabits = async() => {
            const token = localStorage.getItem('token');

            const res = await api.get('http:localhost:5000/api/habits',{
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });

            if(res.ok) {
                const data = await res.json();
                setHabits(data);
            }
        }
        fetchHabits();

    },[reloadTrigger]);


    return(
        <div className="bg-white p-4 rounded shadow-md">
            <h2 className="text-xl font-semibold mb-2">Your Habits</h2>

            {habits.length === 0 ? (
                <p className="text-gray-600">No habits added yet</p>
            ): (
                <ul className="space-y-2">
                    {habits.map((habit) => (
                        <li key={habit._id} className="border p-3 rounded shadow-sm">
                            <h3 className="font-bold">{habit.name}</h3>
                            <p className="text-gray-600">{habit.description}</p>
                            <span className="text-sm text-blue-600">{habit.frequency}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default HabitList;