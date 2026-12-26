
export default function SearchProducts({ search, handleSubmit, formAction }) {

    return <form action={formAction} className="search-form" role="search">
        <div className="search-field">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
            </svg>
            <input type="search" name="search" placeholder="Search products" aria-label="Search products"
                aria-invalid={search.error ? true : undefined}
                aria-describedby={search.error ? "search-error" : undefined} />
            {search.error && <span id="search-error" className="error" role="alert">{search.error}</span>}
        </div>
        <button type="submit" className="btn btn-secondary">Search</button>
        <button type="submit" name="intent" value="reset" className="btn btn-secondary">Reset</button>
    </form>
}