const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");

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
            directory: path.resolve(__dirname, "dist"),
        },
        open: true,
        port: 3000,
        historyApiFallback: {
            index: "/index.html"
        },
        hot: true,
        hot: true,
        client: {
            overlay: false
        },
        headers: {
            "Access-Control-Allow-Origin": "*"
        }
    },
    plugins: [
        new ModuleFederationPlugin({
            name: "container",
            filename: "remoteEntry.js",
            remotes: {
                header: "header@http://localhost:3001/remoteEntry.js",
                products: "products@http://localhost:3002/remoteEntry.js",
                // vueAppHost: "vueApp@http://localhost:3003/remoteEntry.js",
                // nativeJsAppHost: "NativeJsApp@http://localhost:3004/remoteEntry.js",
                footer: "footer@http://localhost:3005/remoteEntry.js",
                // notFound: "notFound@http://localhost:3006/remoteEntry.js",
                container: "container@http://localhost:3000/remoteEntry.js"
            },
            exposes: {
                "./context": "./src/context.jsx"
            },
            shared: {
                react: {
                    singleton: true,
                    requiredVersion: "^18.2.0",
                    // eager: true
                },
                'react-dom': {
                    singleton: true,
                    requiredVersion: "^18.2.0",
                    // eager: true
                },
                'react-router-dom': {
                    singleton: true,
                    // requiredVersion: "^6.0.0",
                    // eager: true
                }
            }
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
        extensions: [".js", ".jsx"],
        alias: {
            '@': path.resolve(__dirname, "src")
        }
    },
    module: {
        rules: [
            {
                test: /\.(jsx|js)?$/,
                include: path.resolve(__dirname, "src"),
                exclude: path.resolve(__dirname, "node_modules"),
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: [
                            [
                                "@babel/preset-env",
                                {
                                    targets: "defaults",
                                },
                            ],
                            "@babel/preset-react",
                        ],
                    }
                },
            },
            {
                test: /\.css$/i,
                use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader"]
            },
            {
                test: /\.(png|jpg|jpeg|svg|gif)$/i,
                type: "asset/resource",
                generator: {
                    filename: 'images/[name].[hash][ext]'
                }
            }
        ],
    },
}