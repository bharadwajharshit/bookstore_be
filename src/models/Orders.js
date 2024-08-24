export default (sequelize, DataTypes) => {
    const OrderSchema = sequelize.define(
        'OrderSchema',
        {
            user_id: {
                type: DataTypes.INTEGER(15),
            },
            book_id: {
                type: DataTypes.INTEGER(),
            },
            order_id: {
                type: DataTypes.STRING(255),
            },
            dispatch_address: {
                type: DataTypes.STRING(255),
            },
            city: {
                type: DataTypes.STRING(255),
            },
            total_amt: {
                type: DataTypes.DOUBLE(),
            },
            order_status: {
                type: DataTypes.ENUM('Pending', 'Delivered', 'Cancelled'),
                defaultValue : "Pending"
            }
        },
        {
            underscored: true,
            timestamps: false,
            tableName: "orders"
        }
    );

    OrderSchema.associate = (models) => {
        OrderSchema.belongsTo(models.BookSchema, { foreignKey: 'book_id', onDelete: 'cascade', as: "books" });
    };

    return OrderSchema;
};
