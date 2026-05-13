import type {ChangeEvent, SubmitEvent} from "react";
import type {User, UserMutation} from "../../types.ts";
import { useState } from "react";

interface Props {
    onSubmit: (user: User) => void;
}

const UserForm = ({onSubmit}: Props) => {
    const [user, setUser] = useState<UserMutation>({
        name: '',
        email: '',
        isAktive: false
    });



    const onFormSubmit = (event: SubmitEvent) => {
        event.preventDefault();
        console.log(user);
        onSubmit({
            id: crypto.randomUUID(),
            ...user
        });
    };

    const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;

        setUser(prevState => ({
            ...prevState,
        [name]: value
        }));
    };


    return (
        <form onSubmit={onFormSubmit}>
            <h4>Add new User</h4>
            <div className='form-group'>
                <label htmlFor='name'> Username </label>
                <input
                    type='text'
                    name='name'
                    id='name'
                    placeholder='Name'
                    className='form-control'
                    value={user.name}
                    onChange={onChangeHandler}
                />
            </div>
            <div className='form-group'>
                <label htmlFor='email'> User email </label>
                <input
                    type='text'
                    name='email'
                    id='email'
                    placeholder='Enter email address'
                    className='form-control'
                    value={user.email}
                    onChange={onChangeHandler}
                />
            </div>
            <button type='submit' className='btn btn-primary mt-2'>Create</button>
        </form>

    );
};

export default UserForm;