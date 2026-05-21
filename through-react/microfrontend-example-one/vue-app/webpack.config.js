const path = require("path");
const { VueLoaderPlugin } = require("vue-loader");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
    mode: "development",
    entry: path.resolve(__dirname, "src", "index.js"),
    output: {
        path: path.resolve(__dirname, "dist"),
        filename: "[name].bundle.js",
        publicPath: "auto",
        clean: true
    },
    devServer: {
        static: {
            directory: path.resolve(__dirname, "dist")
        },
        open: true,
        port: 3003,
        historyApiFallback: {
            index: "/index.html"
        },
        hot: true,
        client: {
            overlay: true
        },
        headers: {
            "Access-Control-Allow-Origin": "*"
        }
    },
    plugins: [
        new VueLoaderPlugin(),
        new ModuleFederationPlugin({
            name: "vueApp",
            filename: "remoteEntry.js",
            exposes: {
                "./VueApp": path.resolve(__dirname, "src", "index.js")
            },
            // shared: {
            //     vue: {
            //         singleton: true,
            //         requiredVersion: "^3.5.27",
            //         eager: true
            //     }
            // }
        }),
        new MiniCssExtractPlugin({
            filename: "[name].css"
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html',
            filename: "index.html",
            scriptLoading: "defer"
        })
    ],
    resolve: {
        extensions: [".js", ".vue", ".json"],
        alias: {
            '@': path.resolve(__dirname, "src")
        }
    },

    module: {
        rules: [
            //  .vue files
            {
                test: /\.vue$/,
                include: path.resolve(__dirname, "src"),
                exclude: path.resolve(__dirname, "node_modules"),
                use: "vue-loader"
            },
            // .js files
            {
                test: /.js$/,
                exclude: path.resolve(__dirname, "node_modules"),
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: [
                            [
                                "@babel/preset-env",
                                {
                                    targets: "defaults",
                                },
                            ],
                        ],
                        plugins: ["@babel/plugin-transform-runtime"]
                    }
                }
            },
            // CSS handling
            {
                test: /\.css$/,
                // use: process.env == "development" ? 'vue-style-loader' : [MiniCssExtractPlugin.loader, 'css-loader']
                use: ['style-loader', 'css-loader'] 
            },
            // images handling
            {
                test: /\.(png|jpg|jpeg|svg|gif)$/i,
                type: "asset/resource",
                generator: {
                    filename: 'images/[name].[hash][ext]'
                }
            }
        ]
    }
}