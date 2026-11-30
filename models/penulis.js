module.exports = (sequelize, DataTypes) => {
    const Penulis = sequelize.define("Penulis", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nama: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false
        },
        password: {
            type: DataTypes.INTEGER,
            allowNull: false,
            unique: true
        }
    }, {
        tableName: "penulis",
        timestamps: true
    });

    Penulis.associate = (models) => {
        Penulis.hasMany(models.Komik, {
            foreignKey: "penulis_id",
            as: "komik"
        });
    };

    return Penulis;
};