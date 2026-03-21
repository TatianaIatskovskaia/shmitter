import {updateTempName} from "../actions/modalWindowActions.js";
import {useDispatch} from "react-redux";

const ModalWindow = ({modalConfig, handleSave, close}) => {

    const dispatch = useDispatch();

    return (
        <div className={'modal'}
             style={{
                 position: 'absolute',
                 top: modalConfig.y,
                 left: modalConfig.x,
                 zIndex: 1000
             }}>
            <p>Change name</p>
            <input
                type={'text'}
                className={'modal-input'}
                value={modalConfig.tempName}
                onChange={e => dispatch(updateTempName(e.target.value))}/>
            <div className={'modal-buttons'}>
                <button onClick={handleSave} className={'btn'}>Save</button>
                <button onClick={close} className={'btn'}>Cancel</button>
            </div>
        </div>
    );
};

export default ModalWindow;