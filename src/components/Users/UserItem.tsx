import type {User} from "../../types.ts";

interface Props {
    user: User;
}

const UserItem = ({user}: Props) => {
    return (
        <div className="card mb-3 border-2 shadow-sm rounded-3">
            <div className="card-body d-flex justify-content-between align-items-center">

                <div>
                    <h5 className="card-title mb-1 fw-bold">
                        {user.name}
                    </h5>

                    <p className="text-muted mb-2">
                        {user.email}
                    </p>

                    <span
                        className={`badge ${
                            user.isActive
                                ? 'bg-success'
                                : 'bg-secondary'
                        }`}
                    >
                        {user.isActive ? 'Active' : 'Inactive'}
                    </span>

                    <span className="badge bg-dark ms-2">
                        {user.category}
                    </span>
                </div>

                <div className="form-check">
                    <input
                        type="checkbox"
                        className="form-check-input fs-5"
                        checked={user.isActive}
                        readOnly
                    />
                </div>

            </div>
        </div>
    );
};

export default UserItem;