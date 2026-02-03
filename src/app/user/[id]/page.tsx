import React from 'react'

async function UserPage({ params }: { params: Promise<{ id: number }> }) {

    const { id } = await params;
    return 
    (
        <div>{id}</div>
    )
}

export default UserPage