import {useContext, useState} from "react";
import {ShmitterContext} from "../utils/context.js";
import ModalWindow from "./ModalWindow.jsx";

const Avatar = ({size}) => {
    const {user, changeAvatar, changeName} = useContext(ShmitterContext);

    const [modalConfig, setModalConfig] = useState({
        isVisible: false,
        x: 0,
        y: 0,
        tempName: ""
    });

    const handleRightClick = (e) => {
        e.preventDefault();
        setModalConfig({
            isVisible: true,
            x: e.pageX,
            y: e.pageY,
            tempName: user.name
        });
    };

    const close = () => setModalConfig({...modalConfig, isVisible: false});

    const handleSave = () => {
        if (modalConfig.tempName.trim()) {
            changeName(modalConfig.tempName);
            close();
        }
    };

    return (
        <>
            <img
                onClick={() => {
                    const url = prompt('Enter avatar url');
                    changeAvatar(url);
                }}
                onContextMenu={handleRightClick}
                className={`user-avatar ${size ?? ''}`}
                src={user.avatar} alt={user.name}/>
            {modalConfig.isVisible && (
                <ModalWindow modalConfig={modalConfig} handleSave={handleSave} close={close} setModalConfig={setModalConfig}/>
            )}
        </>
    );
};

export default Avatar;