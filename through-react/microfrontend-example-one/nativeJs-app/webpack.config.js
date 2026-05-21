const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin")
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin")
const CopyPlugin = require("copy-webpack-plugin");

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
        port: 3004,
        hot: true,
        historyApiFallback: true,
        client: {
            overlay: true
        },
        headers: {
            "Access-Control-Allow-Origin": "*"
        }
    },
    plugins: [
        new ModuleFederationPlugin({
            name: "NativeJsApp",
            filename: "remoteEntry.js",
            exposes: {
                "./NativeJaApp": path.resolve(__dirname, "src", "index.js"),
            },
            // shared: {}
        }),
        new MiniCssExtractPlugin({
            filename: "[name].css"
        }),
        new HtmlWebpackPlugin({
            template: "./src/index.html",
            filename: "index.html",
            scriptLoading: "defer"
        }),
        new CopyPlugin({
            patterns: [
                {
                    from: path.resolve(__dirname, "src/assets/images"),
                    to: path.resolve(__dirname, "dist", "assets/images")
                }
            ]
        }),
    ],
    resolve: {
        extensions: [".js"],
        alias: {
            '@': path.resolve(__dirname, "src")
        }
    },
    module: {
        rules: [
            // ✅ Images - webpack bundling
            {
                test: /.(avif|webp|png|jpg|jpeg|svg)$/,
                type: "asset/resource",
                generator: {
                    filename: 'assets/images/[name].[hash][ext]'
                }
            },
            // CSS
            {
                test: /\.css$/i,
                use: [MiniCssExtractPlugin.loader, "css-loader"]
            },
            // SCSS 
            {
                test: /\.scss$/i,
                use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"]
            },
            // Fonts
            {
                test: /.(ttf|woff|woff2|eot|otf)$/,
                type: "asset/resource",
                generator: {
                    filename: 'assets/fonts/[name].[hash][ext]'
                }
            }
        ]
    },
    devtool: "eval-source-map"
}