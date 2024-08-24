import repository from "../repositories/index.js";
const { accountRepository } = repository;

export default {
    async userLogin(req, res, next) {
        try {
            let findUser = await accountRepository.userLogin(req);
            // console.log("findUser----", findUser);
            if (findUser) {
                let authenticate = await accountRepository.addAuthenticate(req, findUser);
                if (authenticate) {
                    res.status(200).json({
                        status: true,
                        message: "Login Successfully",
                        data: {
                            userLoginData: findUser,
                            token: authenticate.id_token
                        },
                    });
                } else {
                    res.status(400).json({
                        success: false,
                        message: "Login Failed",
                        data: {}
                    });
                }
            } else {
                res.status(400).json({
                    success: false,
                    message: "Login Failed",
                    data: {}
                });
            }

        } catch (error) {
            console.log("error--con--", error);
            res.status(404).json({
                success: false,
                message: "Something Went Wrong!!",
                data: {}
            });
        }
    },

    async userRegister(req, res, next) {

        try {
            let findUser = await accountRepository.findUser(req);
            // console.log("findUser----", findUser);
            if (!findUser) {
                let register = await accountRepository.userRegister(req);
                if (register) {
                    res.status(200).json({
                        status: true,
                        message: "Register Successfully",
                        data: register,
                    });
                } else {
                    res.status(400).json({
                        success: false,
                        message: "Register Failed",
                        data: {}
                    });
                }
            } else {
                res.status(400).json({
                    success: false,
                    message: "Already Registered!!",
                    data: {}
                });
            }

        } catch (error) {
            console.log("error--con--", error);
            res.status(404).json({
                success: false,
                message: "Something Went Wrong!!",
                data: {}
            });
        }

    },
}