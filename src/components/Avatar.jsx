import {useState} from "react";
import ModalWindow from "./ModalWindow.jsx";
import {useDispatch, useSelector} from "react-redux";
import {changeAvatar, changeName} from "../actions/userActions.js";

const Avatar = ({size}) => {
    const {avatar, name} = useSelector(state => state.user);
    const dispatch = useDispatch()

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
            tempName: name
        });
    };

    const close = () => setModalConfig({...modalConfig, isVisible: false});

    const handleSave = () => {
        if (modalConfig.tempName.trim()) {
            dispatch(changeName(modalConfig.tempName.trim()));
            close();
        }
    };

    return (
        <>
            <img
                onClick={() => {
                    const url = prompt('Enter avatar url');
                    dispatch(changeAvatar(url));
                }}
                onContextMenu={handleRightClick}
                className={`user-avatar ${size ?? ''}`}
                src={avatar}
                alt={name}/>
            {modalConfig.isVisible && (
                <ModalWindow modalConfig={modalConfig} handleSave={handleSave} close={close} setModalConfig={setModalConfig}/>
            )}
        </>
    );
};

export default Avatar;