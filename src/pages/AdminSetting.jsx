import React from 'react'
import { useParams } from 'react-router';

function AdminSetting() {
    const params = useParams()
    console.log("params", params);

    return (
        <div>Admin DYnamic ROutE sETTING</div>
    )
}

export default AdminSetting