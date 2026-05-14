import type {ChangeEvent, SubmitEvent} from "react";
import type {User, UserMutation} from "../../types.ts";
import {useState} from "react";

interface Props {
    onSubmit: (user: User) => void;
}

export type Category = 'User' | 'Editor' | 'Admin';

const CATEGORIES: Category [] = ['User', 'Editor', 'Admin'];


const UserForm = ({onSubmit}: Props) => {
    const [user, setUser] = useState<UserMutation>({
        name: '',
        email: '',
        isActive: false,
        category: 'User'
    });


    const onFormSubmit = (event: SubmitEvent) => {
        event.preventDefault();

        if (!user.name || !user.email) {
            alert("Please enter your name and email");
            return;
        }


        onSubmit({
            id: crypto.randomUUID(),
            ...user
        });
        setUser({
            name: '',
            email: '',
            iisActive: false,
            category: 'User'
        });
    };

    const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
        const {name, value} = event.target;

        setUser(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const onChangeCheckboxHandler = (event: ChangeEvent<HTMLInputElement>) => {
        const {checked} = event.target;

        setUser(prevState => ({
            ...prevState,
            isActive: checked
        }));
    }


    return (
        <form onSubmit={onFormSubmit}>
            <h4>Add new User</h4>
            <div className="form-group d-flex flex-column">
                <div className='mb-3'>
                    <label htmlFor='name' className='form-label'> Username </label>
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
                <div className='mb-3'>
                    <label htmlFor='email' className='form-label'> User email </label>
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
            </div>
            <select
                name='category'
                value={user.category}
                onChange={(e) =>
                    setUser(prev => ({
                        ...prev,
                        category: e.target.value as Category
                    }))
                }
            >
                {CATEGORIES.map(category => (
                    <option key={category} value={category}>
                        {category}
                    </option>
                ))}
            </select>
            <div className="form-check mb-2 mt-2">
                <input className="form-check-input"
                       type="checkbox"
                       checked={user.isActive}
                       name='isActive'
                       onChange={onChangeCheckboxHandler}
                       id="checkDefault"/>
                <label className="form-check-label" htmlFor="checkDefault">
                   Is active?
                </label>
            </div>
            <button type='submit' className='btn btn-dark '>Create</button>
        </form>

    );
};

export default UserForm;