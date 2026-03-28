import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {changeStats} from "../feachers/stats/statsSlice.js";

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
                <div onClick={() => dispatch(changeStats({statsType:'followers', sum: 1}))}
                     onContextMenu={(e) => {
                         e.preventDefault();
                         dispatch(changeStats({statsType:'followers', sum: -1}))
                     }}>
                    Followers: {followers}
                </div>
                <div onClick={() => dispatch(changeStats({statsType:'followings', sum: 1}))}
                     onContextMenu={(e) => {
                         e.preventDefault();
                         dispatch(changeStats({statsType:'followings', sum: -1}))
                     }}>
                    Followings: {followings}
                </div>
            </div>
        </div>
    );
};

export default Stats;