import React, { useState } from 'react'

interface SearchBarProps {
    onSearch: (term: string) => void
}

export default function SearchBar({ onSearch }: SearchBarProps) {

    const [searchTerm, setSearchTerm] = useState('');

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        setSearchTerm(event.target.value.trim());
    }

    function handleSearch() {
        if (searchTerm)
            onSearch(searchTerm);
    }

    return (
        <React.Fragment>
            <div className='py-md flex gap-md justify-center'>
                <input
                    className='pr-lg'
                    placeholder='Type here to start search'
                    onChange={handleChange}
                    onKeyDown={(e) => {
                        if (e.key = '\n') {
                            handleSearch();
                        }
                    }}
                />
                <span className={searchTerm.trim() ? '' : 'cursor-not-allowed'}>
                    <button
                        className={searchTerm.trim() ? 'cursor-pointer' : 'disable'}
                        onClick={handleSearch}
                    >
                        Search
                    </button>
                </span>
            </div>
            <div>
                <p>Character count: {searchTerm.length}</p>
            </div>
        </React.Fragment>
    )
}
