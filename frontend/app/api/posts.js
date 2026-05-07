const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function getAllPosts() {
    const res = await fetch(`${API_BASE}/api/posts`, {
	method: 'GET',
	headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) {
	const text = await res.text();
	const body = (() => {
	    try {
		return JSON.parse(text);
	    } catch {
		return { message: text };
	    }
	})();
	const err = new Error(body.error || body.message || 'Failed to fetch posts');
	err.status = res.status;
	err.body = body;
	throw err;
    }
    
    return res.json();
}

export async function createPost(data) {
    const res = await fetch(`${API_BASE}/api/posts`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json' 
        },
        body: JSON.stringify(data),
    });
    if (!res.ok) {
        const text = await res.text();
        const body = (() => {
            try {
                return JSON.parse(text);
            } catch {
                return { message: text };
            }
        })();
        const err = new Error(body.error || body.message || 'Failed to create post');
        err.status = res.status;
        err.body = body;
        throw err;
    }
    return res.json();
}
