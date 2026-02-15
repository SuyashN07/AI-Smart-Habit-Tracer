function DashboardLayout({children}) {
    return(
        <div className="min-h-screen flex flex-col">
            <nav className="bg-gray-800 text-white p-4">
                <div className="container mx-auto flex justify-between">
                    <span className="font-bold">Smart Habit Tracker</span>

                    <button
                        onClick={() => {
                            localStorage.removeItem('token');
                            window.location.reload();
                        }}
                        className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
                    >
                        Logout
                    </button>

                </div>
            </nav>

            <main className="flex-1 bg-gray-100 p-6">{children}</main>
        </div>
    )
}

export default DashboardLayout;