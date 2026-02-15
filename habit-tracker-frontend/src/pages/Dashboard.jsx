import DashboardLayout from '../layouts/DashboardLayout';
import HabitList from '../components/HabitList';
import HabitForm from '../components/HabitForm';
import { useState } from 'react';

function Dashboard() {
    const [reloadFlag,setReloadFlag] = useState(false);

    const refreshHabits = () => setReloadFlag((prev) => !prev);

    return(
        <DashboardLayout>
            <HabitForm onHabitCreated={refreshHabits} />
            <HabitList reloadTrigger={reloadFlag} />
        </DashboardLayout>
    );
}

export default Dashboard;