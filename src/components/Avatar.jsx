import ModalWindow from "./ModalWindow.jsx";
import {useDispatch, useSelector} from "react-redux";
import {changeAvatar, changeName} from "../feachers/user/userSlice.js";
import {closeModal, openModal} from "../feachers/window/windowSlice.js";

const Avatar = ({size}) => {
    const {avatar, name} = useSelector(state => state.user);
    const dispatch = useDispatch()
    const modalConfig = useSelector(state => state.window)

    return (
        <>
            <img
                onClick={() => {
                    const url = prompt('Enter avatar url');
                    dispatch(changeAvatar(url));
                }}
                onContextMenu={(e) => {
                    e.preventDefault();
                    dispatch(openModal({
                        x: e.clientX,
                        y: e.clientY,
                        tempName: name
                    }));
                }}
                className={`user-avatar ${size ?? ''}`}
                src={avatar}
                alt={name}/>
            {modalConfig.isVisible && (
                <ModalWindow
                    modalConfig={modalConfig}
                    handleSave={() => {
                        dispatch(changeName(modalConfig.tempName));
                        dispatch(closeModal());
                    }}
                    close={() => dispatch(closeModal())}/>
            )}
        </>
    );
};

export default Avatar;