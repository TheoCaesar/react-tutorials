import React from "react";
export default function Messages(){
    // const [unreadMessages, setUnreadMessages]=React.useState([]);
    const [unreadMessages, setUnreadMessages]=React.useState(['a']);
    // const [unreadMessages, setUnreadMessages]=React.useState(['a', 'b']);
    
    function displayNotification(){
        let notificaiton = ''; 
        if (unreadMessages.length == 1) 
            notificaiton = "You have 1 unread message";
        else if (unreadMessages.length > 1)
            notificaiton = "You have "+unreadMessages.length + " unread messages.";
        else notificaiton = 'You\'re all caught up!';
        return notificaiton;
    }

    return (
        <div className="container messages">
            <p>{displayNotification()}</p>
        </div>
    )
}