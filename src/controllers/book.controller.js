import repository from "../repositories/index.js";
const { bookRepository } = repository;

export default {

    async getBookList(req, res, next) {
        try {
            const bookList = await bookRepository.getBookList(req);
            if (bookList.length > 0) {
                res.status(200).json({
                    success: true,
                    message: "Books Found Successfully",
                    data: bookList,
                });
            } else {
                res.status(400).json({
                    success: false,
                    message: "No Found Data!!",
                    data: bookList,
                });
            }
        } catch (error) {
            res.status(404).json({
                success: false,
                message: "Something Went Wrong!!",
                data: [],
            });
        }
    },

    async getBookDetails(req, res, next) {
        try {
            const bookDetails = await bookRepository.getBookDetails(req);
            if (bookDetails) {
                res.status(200).json({
                    success: true,
                    message: "Book Found Successfully",
                    data: bookDetails,
                });
            } else {
                res.status(400).json({
                    success: false,
                    message: "No Found Data!!",
                    data: bookDetails,
                });
            }
        } catch (error) {
            res.status(404).json({
                success: false,
                message: "Something Went Wrong!!",
                data: {},
            });
        }
    },

    async addCart(req, res, next) {
        try {
            const cart = await bookRepository.addCart(req);
            if (cart) {
                res.status(200).json({
                    success: true,
                    message: "Added Successfully",
                    data: cart,
                });
            } else {
                res.status(400).json({
                    success: false,
                    message: "Failed To Add!!",
                    data: cart,
                });
            }
        } catch (error) {
            res.status(404).json({
                success: false,
                message: "Something Went Wrong!!",
                data: {},
            });
        }
    },

    async getCartList(req, res, next) {
        try {
            const cartList = await bookRepository.getCartList(req);
            if (cartList.length > 0) {
                res.status(200).json({
                    success: true,
                    message: "Cart Data Found Successfully",
                    data: cartList,
                });
            } else {
                res.status(400).json({
                    success: false,
                    message: "No Found Data!!",
                    data: cartList,
                });
            }
        } catch (error) {
            res.status(404).json({
                success: false,
                message: "Something Went Wrong!!",
                data: {},
            });
        }
    },

    async getTotalPrice(req, res, next) {
        try {
            const price = await bookRepository.getTotalPrice(req);
            if (price > 0) {
                res.status(200).json({
                    success: true,
                    message: "Successfully",
                    data: price,
                });
            } else {
                res.status(400).json({
                    success: false,
                    message: "No Found Data!!",
                    data: price,
                });
            }
        } catch (error) {
            res.status(404).json({
                success: false,
                message: "Something Went Wrong!!",
                data: {},
            });
        }
    },

    async deleteBookFromCart(req, res, next) {
        try {
            const deletedata = await bookRepository.deleteBookFromCart(req);
            if (deletedata == 1) {
                res.status(200).json({
                    success: true,
                    message: "Book Deleted From Cart",
                    data: deletedata,
                });
            } else {
                res.status(400).json({
                    success: false,
                    message: "No Found Data!!",
                    data: deletedata,
                });
            }
        } catch (error) {
            res.status(404).json({
                success: false,
                message: "Something Went Wrong!!",
                data: {},
            });
        }
    },

    async addOrder(req, res, next) {
        try {
            const findCart = await bookRepository.findCart(req);
            if (findCart) {
                const order = await bookRepository.addOrder(req);
                if (order) {
                    res.status(200).json({
                        success: true,
                        message: "Added Successfully",
                        data: order,
                    });
                } else {
                    res.status(400).json({
                        success: false,
                        message: "Failed To Add!!",
                        data: order,
                    });
                }
            } else {
                res.status(400).json({
                    success: false,
                    message: "Item Not Found For Order!!",
                    data: {},
                });
            }

        } catch (error) {
            res.status(404).json({
                success: false,
                message: "Something Went Wrong!!",
                data: {},
            });
        }
    },

    async getOrderHistory(req, res, next) {
        try {
            const orderHistory = await bookRepository.getOrderHistory(req);
            if (orderHistory.length > 0) {
                res.status(200).json({
                    success: true,
                    message: "Order Found Successfully",
                    data: orderHistory,
                });
            } else {
                res.status(400).json({
                    success: false,
                    message: "No Found Data!!",
                    data: orderHistory,
                });
            }
        } catch (error) {
            res.status(404).json({
                success: false,
                message: "Something Went Wrong!!",
                data: {},
            });
        }
    },

    async getOrderDetails(req, res, next) {
        try {
            const orderHistoryDetails = await bookRepository.getOrderDetails(req);
            if (orderHistoryDetails) {
                res.status(200).json({
                    success: true,
                    message: "Order Found Successfully",
                    data: orderHistoryDetails,
                });
            } else {
                res.status(400).json({
                    success: false,
                    message: "No Found Data!!",
                    data: orderHistoryDetails,
                });
            }
        } catch (error) {
            res.status(404).json({
                success: false,
                message: "Something Went Wrong!!",
                data: {},
            });
        }
    },
}