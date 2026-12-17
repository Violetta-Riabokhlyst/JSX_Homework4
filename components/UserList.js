import React from "react";
import UserCard from "./UserCard";
import avatar1 from "../images/avatar1.png";
import avatar2 from "../images/avatar2.png";

class UserList extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            users: [
                {
                    id: 1,
                    name: "Alice",
                    age: 18,
                    avatar: avatar1
                },
                {
                    id: 2,
                    name: "Max",
                    age: 20,
                    avatar: avatar2
                }
            ],
            name: "",
            age: "",
            avatar: avatar1
        };
    }

    addUser = () => {
        if (this.state.name === "" || this.state.age === "") {
            return;
        }

        const newUser = {
            id: this.state.users.length + 1,
            name: this.state.name,
            age: Number(this.state.age),
            avatar: this.state.avatar
        };

        this.setState({
            users: [...this.state.users, newUser],
            name: "",
            age: "",
            avatar: avatar1
        });
    };

    render() {
        return (
            <div className="user-list">
                <h2>Users</h2>

                <div className="users">
                    {this.state.users.map((user) => (
                        <UserCard
                            key={user.id}
                            name={user.name}
                            age={user.age}
                            avatar={user.avatar}
                        />
                    ))}
                </div>

                <div className="user-form">
                    <h2>Add a new user</h2>

                    <input
                        type="text"
                        placeholder="Enter name"
                        value={this.state.name}
                        onChange={(event) => this.setState({
                            name: event.target.value
                        })}
                    />

                    <input
                        type="number"
                        placeholder="Enter age"
                        value={this.state.age}
                        onChange={(event) => this.setState({
                            age: event.target.value
                        })}
                    />

                    <select
                        value={this.state.avatar}
                        onChange={(event) => this.setState({
                            avatar: event.target.value
                        })}
                    >
                        <option value={avatar1}>Avatar 1</option>
                        <option value={avatar2}>Avatar 2</option>
                    </select>

                    <button onClick={this.addUser}>
                        Add User
                    </button>
                </div>
            </div>
        );
    }
}

export default UserList;