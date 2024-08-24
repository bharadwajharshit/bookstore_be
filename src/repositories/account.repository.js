import models from '../models/index.js';
import service from '../services/logger.service.js';
import bcrypt from "bcryptjs";
import jwt from '../services/jwt.service.js';

const { User, UserDevice } = await models();
const { logger } = service;

export default {
    async createHashData(password) {
        try {
            const salt = await bcrypt.genSalt();
            return await bcrypt.hash(password, salt);
        } catch (error) {
            console.log("error errtyy", error);
            logger.error(`Account create hash data error:${error}`);
            throw Error(error);
        }
    },

    async compareUserPassword(password, hashPassword) {

        if (password && hashPassword) {
            console.log("password, hashPassword---", password, hashPassword);
            const isPasswordMatch = await bcrypt.compare(password, hashPassword);
            console.log("isPasswordMatch-----", isPasswordMatch);
            return isPasswordMatch;
        }
        return false;
    },

    async userLogin(req) {
        try {
            let findUser = await User.findOne({
                where: {
                    username: req.body.username,
                }
            });

            if (findUser) {
                const isPasswordMatch = await this.compareUserPassword(
                    req.body.password,
                    findUser.password
                );
                if (isPasswordMatch) {
                    return findUser
                }
            } else {
                return null
            }

        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async addAuthenticate(req, findUser) {
        try {
            const token = await jwt.createToken(findUser.dataValues);
            const tokenData = {
                user_id: findUser.id,
                id_token: token,
            };
            let addToken = await this.addUpdateUserToken(tokenData);

            return tokenData;

        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async addUpdateUserToken(tokenData) {
        try {
            const { user_id } = tokenData;
            const userDeviceToken = await this.getUserDeviceToken(user_id);
            if (userDeviceToken) {
                let update = await this.updateUserToken(tokenData);
            } else {
                let addToken = await this.addUserToken(tokenData);
            }
        } catch (error) {
            console.log("error-----12345-----", error);
            logger.error(`Account add update user device error:${error}`);
            throw Error(error);
        }
    },

    async getUserDeviceToken(user_id) {
        try {
            const userData = await UserDevice.findOne({ where: { user_id: user_id } });
            return userData;

        } catch (error) {
            console.log(error);
            logger.error(
                `Account get user device token error:${error},user id: ${user_id?.id}`
            );
            throw Error(error);
        }
    },



    async findUserToken(id_token) {
        try {
            let userToken = await UserDevice.findOne({
                where: {
                    id_token: id_token
                }
            });

            return userToken;
        } catch (error) {
            console.log("error----ser--", error);
            logger.error(`country add error:${error}`);
            throw Error(error);
        }
    },

    async updateUserToken(tokenData) {
        try {
            if (tokenData.id_token != null) {
                let nullDeviceToken = await UserDevice.update({ id_token: null }, {
                    where: {
                        id_token: tokenData.id_token
                    }
                })
            }
            const updateUser = await UserDevice.update(tokenData, {
                where: { user_id: tokenData.user_id },
            });
            if (updateUser == 1) {
                return tokenData;
            } else {
                return null;
            }

        } catch (error) {
            console.log("error-----updateUserDevice", error);
            logger.error(
                // `Account update user device error: ${error} ,user id: ${req?.user?.id}`
                `Account update user device error: ${error}`
            );
            throw Error(error);
        }
    },

    async addUserToken(tokenData) {
        try {
            if (tokenData.id_token != null) {
                let nullDeviceToken = await UserDevice.update({ id_token: null }, {
                    where: {
                        id_token: tokenData.id_token
                    }
                })
            }
            let addToken = await UserDevice.create(tokenData);
            return addToken;
        } catch (error) {
            console.log(error);
            logger.error(`Account add user device error:${error}`);
            throw Error(error);
        }
    },

    async findUser(req) {
        try {
            let findUser = await User.findOne({
                where: {
                    username: req.body.username,
                    email: req.body.email
                }
            });

            return findUser;
        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async userRegister(req) {
        try {
            let bodyData = req.body;
            const hashPassword = await this.createHashData(bodyData.password);
            bodyData.password = hashPassword;
            let register = await User.create(bodyData);
            return register;
        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    }
}

