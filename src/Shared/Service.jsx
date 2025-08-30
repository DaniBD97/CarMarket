import axios from "axios";

const SendBirdAppId = import.meta.env.VITE_SENDBIRD_API_KEY;
const SendBirdToken = import.meta.env.VITE_SENDBIRD_TOKEN;

const FormatResult = (res) => {

    let result = [];
    let finalResult = [];

    res.forEach((item) => {
        const listingId = item.carDetails?.id;
        if (!result[listingId]) {
            result[listingId] = {
                car: item.carDetails,
                images: []
            }
        }

        if (item.carImages) {
            result[listingId].images.push(item.carImages)
        }

    })

    result.forEach((item) => {
        finalResult.push({
            ...item.car,
            images: item.images

        })

    })

    return finalResult;

}

const CreateSendBirdUser = (userId, nickname, profileUrl) => {

    return axios.post(`https://api-${SendBirdAppId}.sendbird.com/v3/users`, {
        user_id: userId,
        nickname: nickname,
        profile_url: profileUrl,
        issue_acces_token: false
    }, {
        headers: {
            'Content-Type': 'application/json',
            'Api-Token': SendBirdToken
        }
    });

}

const CreateSendBirdChannel = (users, title) => {

    return axios.post(`https://api-${SendBirdAppId}.sendbird.com/v3/group_channels`, {
        user_ids: users,
        is_distinct: true,
        name: title,

    },
        {
            headers: {
                'Content-Type': 'application/json',
                'Api-Token': SendBirdToken
            }
        })

}

export default { FormatResult, CreateSendBirdUser, CreateSendBirdChannel };