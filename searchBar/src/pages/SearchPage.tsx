import React from "react";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import type { User } from "../lib/types";
import SearchBar from "../components/search-bar";

export default function SearchPage() {
    const { data, loading, error } =
        useFetch<User[]>('https://jsonplaceholder.typicode.com/users');

    return (
        <React.Fragment>
            <nav>
                <Link to='/login'>Login</Link>
            </nav>
            <br />
            <SearchBar onSearch={(term) => { console.log(term) }} />
            {loading ? <p>Loading...</p>
                : error ? <p>Something went wrong: {error}</p>
                    :
                    <ul>
                        {data?.map(user => (
                            <li key={user.id}>
                                <p>Name: {user.name}</p>
                                <p>Company: {user.company.name}</p>
                            </li>
                        ))}
                    </ul>
            }
        </React.Fragment>

    );
}
