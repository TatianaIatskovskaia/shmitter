const ModalWindow = ({modalConfig, setModalConfig, handleSave, close}) => {

    return (
        <div className={'modal'}
             style={{
                 top: modalConfig.y,
                 left: modalConfig.x
             }}>
            <p>Change name</p>
            <input
                type={'text'}
                className={'modal-input'}
                value={modalConfig.tempName}
                onChange={e => setModalConfig({...modalConfig, tempName: e.target.value})}/>
            <div className={'modal-buttons'}>
                <button onClick={handleSave} className={'btn'}>Save</button>
                <button onClick={close} className={'btn'}>Cancel</button>
            </div>
        </div>
    );
};

export default ModalWindow;