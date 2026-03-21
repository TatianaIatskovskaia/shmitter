import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {changeStats} from "../actions/statsActions.js";

const Stats = () => {
    const {name} = useSelector (state => state.user);
    const {followings, followers} = useSelector (state => state.stats);
    const dispatch = useDispatch()

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={'stats'}>
                <div onClick={() => dispatch(changeStats('followers', 1))}
                     onContextMenu={(e) => {
                         e.preventDefault();
                         dispatch(changeStats('followers', -1))
                     }}>
                    Followers: {followers}
                </div>
                <div onClick={() => dispatch(changeStats('followings', 1))}
                     onContextMenu={(e) => {
                         e.preventDefault();
                         dispatch(changeStats('followings', -1))
                     }}>
                    Followings: {followings}
                </div>
            </div>
        </div>
    );
};

export default Stats;