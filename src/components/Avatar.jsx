import ModalWindow from "./ModalWindow.jsx";
import {useDispatch, useSelector} from "react-redux";
import {changeAvatar, changeName} from "../actions/userActions.js";
import {closeModal, openModal} from "../actions/modalWindowActions.js";

const Avatar = ({size}) => {
    const {avatar, name} = useSelector(state => state.user);
    const dispatch = useDispatch()
    const modalConfig = useSelector(state => state.modal)

    return (
        <>
            <img
                onClick={() => {
                    const url = prompt('Enter avatar url');
                    dispatch(changeAvatar(url));
                }}
                onContextMenu={(e) => {
                    e.preventDefault();
                    dispatch(openModal(e, name)); // Вся математика с координатами ушла в экшен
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
                    close={close}/>
            )}
        </>
    );
};

export default Avatar;