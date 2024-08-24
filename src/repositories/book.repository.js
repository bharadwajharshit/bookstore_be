import models from '../models/index.js';
import service from '../services/logger.service.js';

const { BookSchema, CartSchema, OrderSchema } = await models();
const { logger } = service;

export default {

    async getBookList(req) {
        try {
            let bookList = await BookSchema.findAll();
            return bookList;
        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async getBookDetails(req) {
        try {
            let bookDetail = await BookSchema.findOne({
                where: {
                    id: req.params.book_id
                }
            });
            return bookDetail;
        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async addCart(req) {
        try {
            let bodyData = req.body;
            let findCart = await CartSchema.findAll({
                where: {
                    user_id: req.userToken.user_id,
                    book_id: bodyData.book_id,
                    status: "Pending"
                }
            })
            if (findCart.length == 0) {
                bodyData.user_id = req.userToken.user_id
                let cart = await CartSchema.create(bodyData);
                return cart;
            } else {
                return null
            }

        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async getCartList(req) {
        try {
            console.log("req.auth---", req.userToken.user_id);
            let cartList = await CartSchema.findAll(
                {
                    where: {
                        user_id: req.userToken.user_id,
                        status: "Pending"
                    }
                }, {
                include: [
                    {
                        model: BookSchema,
                        as: "books"
                    }
                ]
            });
            return cartList;
        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async getTotalPrice(req) {
        try {
            let queryData = req.query;
            let findPrice = await BookSchema.findOne({
                where: {
                    id: queryData.book_id
                }
            });
            let total_amt = (queryData.quantity * findPrice.price)
            return total_amt;
        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async deleteBookFromCart(req) {
        try {
            let cart = await CartSchema.destroy({
                where: {
                    user_id: req.userToken.user_id,
                    book_id: req.params.book_id,
                    status: "Pending"
                }
            });
            return cart;
        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async findCart(req) {
        try {
            console.log(" req.userToken.user_id---", req.userToken.user_id);
            let cart = await CartSchema.findOne({
                where: {
                    id: req.body.cart_id,
                    user_id: req.userToken.user_id,
                    book_id: req.body.book_id
                },
                raw: true
            });
            if (cart && cart.status == "Complete") {
                return null
            } else {
                return cart
            }
        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async addOrder(req) {
        try {
            let bodyData = req.body;
            let currentDate = new Date();
            let currentTime = currentDate.getSeconds();
            let orderId = `OD-${currentTime}`
            bodyData.order_id = orderId;
            bodyData.user_id = req.userToken.user_id;
            let order = await OrderSchema.create(bodyData);
            if (order) {
                let updateCart = await CartSchema.update({ status: "Complete" }, {
                    where: {
                        id: bodyData.cart_id
                    }
                });
            }
            return order;
        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async getOrderHistory(req) {
        try {
            let queryData = req.query;
            let where = {}

            if (queryData.order_status) {
                where.order_status = queryData.order_status
            }

            let orderHistory = await OrderSchema.findAll({
                where: where,
                include: [
                    {
                        model: BookSchema,
                        as: "books"
                    }
                ]
            });
            return orderHistory;

        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },

    async getOrderDetails(req) {
        try {
            let orderHistory = await OrderSchema.findOne({
                where: {
                    id: req.params.id
                },
                include: [
                    {
                        model: BookSchema,
                        as: "books"
                    }
                ]
            });
            return orderHistory;
        } catch (error) {
            console.log("error----ser--", error);
            logger.error(error);
            throw Error(error);
        }
    },
}

