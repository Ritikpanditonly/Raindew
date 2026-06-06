import API from "../api/axios";

export const getBanners = async () => {
    const res = await API.get("/banners");
    return res.data.data;
};