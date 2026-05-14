import UserItem from "./UserItem.tsx";
import type { User } from "../../types.ts";

interface Props {
    users: User[];
}

const Users = ({users}: Props) => {
    return (
        <div>
            <h3>Users</h3>
            {users.map((user: User) => (
                <UserItem
                    key={user.id}
                    user={user}
                />
            ))}
        </div>
    );
};

export default Users;