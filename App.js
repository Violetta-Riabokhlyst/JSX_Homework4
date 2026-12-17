import Header from "./components/Header";
import UserList from "./components/UserList";
import Footer from "./components/Footer";

function App() {
    return (
        <div>
            <Header title="My User App" />
            <UserList />
            <Footer text="User App - React Project" />
        </div>
    );
}

export default App;