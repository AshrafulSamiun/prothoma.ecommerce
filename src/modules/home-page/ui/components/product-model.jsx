import { getAllColor } from "@/modules/color/api-state/color-hook";
import { getProductVariantByIdForFrontend } from "@/modules/product/server/Hooks/varient-hook";
import { ShareModal } from "@/modules/single-product/ui/components/share-modal";
import { getAllSizeFrontend } from "@/modules/size/api-state/size-hook";
import { addToCart } from "@/Redux/hook/addToCartHook";
import {
    relatedProductsByCategory,
    singleProduct,
} from "@/Redux/hook/productHook";
import { addWishlist } from "@/Redux/hook/wishlistHook";
import {
    ArrowRightLeftIcon,
    CarIcon,
    ChartSplineIcon,
    FileQuestionIcon,
    Heart,
    RefreshCcw,
    Share2Icon,
    ShoppingCartIcon,
    StarIcon,
    Truck,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export const ProductModel = ({ open, onClose, id }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch();
    const router = useRouter();
    const { product, relatedProducts } = useSelector((state) => state.product);
    const { variants } = useSelector((state) => state.variant);
    const { sizes } = useSelector((state) => state.size);
    const { colors } = useSelector((state) => state.color);
    const { carts } = useSelector((state) => state.cart);
    const { wishlist } = useSelector((state) => state.wishlist);
    const [colorId, setColorId] = useState("");
    const [sizeId, setSizeId] = useState("");
    const [variantId, setVariantId] = useState("");
    const [qty, setQty] = useState(1);
    const [tab, setTab] = useState("description");
    if (!open) return null;

    useEffect(() => {
        dispatch(getAllSizeFrontend());
        dispatch(getAllColor());
        dispatch(singleProduct(id));
        dispatch(getProductVariantByIdForFrontend(id));
    }, [dispatch, id]);

    const increment = () => setQty(qty + 1);
    const decrement = () => qty > 1 && setQty(qty - 1);

    useEffect(() => {
        if (variants?.variants?.length > 0) {
            const first = variants.variants[0];
            setColorId(first.color_id);
            setSizeId(first.size_id);
            setVariantId(first.id);
        }
    }, [variants]);

    useEffect(() => {
        if (product?.data?.category_id) {
            dispatch(relatedProductsByCategory(product.data.category_id));
        }
    }, [dispatch, product?.data?.category_id]);

    const handelAddToCart = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            router.push(`/login?redirect=/product/${id}`);
            return;
        }

        const data = {
            product_id: Number(id),
            variant_id: Number(variantId),
            quantity: qty,
            size_id: Number(sizeId),
            color_id: Number(colorId),
        };

        dispatch(addToCart(data));

        if (carts?.message) {
            toast.success(carts?.message);
        }
    };

    const handelAddWishlist = () => {
        dispatch(addWishlist(id));
    };

    useEffect(() => {
        if (wishlist?.message) {
            toast.success(wishlist?.message);
        }
    }, [wishlist]);

    console.log(product, variants);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div onClick={onClose} className="absolute inset-0 bg-black/50" />

            <div className="relative h-[450px] overflow-auto bg-white rounded shadow-lg w-full max-w-4xl mx-4 p-6 animate-scaleIn">
                <h2 className="text-xl font-semibold mb-4">
                    {product?.data?.name}
                </h2>

                <div className="my-10 container mx-auto grid-cols-2 grid gap-5">
                    <div>
                        <Image
                            width={1000}
                            height={1000}
                            alt={product?.data?.name || "Product image"}
                            className="rounded-2xl"
                            src={
                                product?.data?.product_images?.[0]
                                    ?.product_image
                            }
                        />
                        <div className="grid grid-cols-4 gap-3 mt-3">
                            {product?.data?.product_images?.[0]
                                ?.product_image && (
                                <Image
                                    width={1000}
                                    height={1000}
                                    alt={product?.data?.name || "Product image"}
                                    className="rounded-2xl"
                                    src={
                                        product.data.product_images[0]
                                            .product_image
                                    }
                                />
                            )}
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center gap-3 mt-2">
                            <ChartSplineIcon className="text-orange-600" />
                            <p className="text-md font-sans">
                                Selling fast! 4 people have this in their carts.
                            </p>
                        </div>
                        <h1 className="text-3xl mt-4 font-sans font-bold">
                            {product?.data?.name}
                        </h1>
                        <div className="flex items-center gap-1 mt-2">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <StarIcon
                                    key={i}
                                    className={
                                        i <= 4
                                            ? "fill-yellow-500 text-yellow-500"
                                            : "text-yellow-500"
                                    }
                                />
                            ))}

                            <p className="text-lg text-yellow-500 underline font-semibold ml-5 font-mono">
                                20 Reviews
                            </p>
                        </div>

                        <div className="mt-3">
                            <div className="flex items-center">
                                <h5 className="font-mono text-2xl text-gray-400 font-semibold">
                                    MRP:{" "}
                                    <span className="text-orange-600">
                                        ${" "}
                                        {colorId && sizeId
                                            ? (variants?.variants?.find(
                                                  (i) =>
                                                      Number(i.size_id) ===
                                                          Number(sizeId) &&
                                                      Number(i.color_id) ===
                                                          Number(colorId),
                                              )?.price ?? product?.data?.price)
                                            : product?.data?.price}
                                    </span>
                                </h5>
                                <p className="ml-3 font-mono text-gray-500 line-through text-sm">
                                    $ 45.00
                                </p>
                                <p className="ml-5 bg-orange-100 px-3 py-1 rounded-full font-mono text-orange-600 font-semibold">
                                    7% OFF
                                </p>
                            </div>
                            <p className="font-mono text-[16px] mt-2 text-gray-400">
                                Inclusive all the text
                            </p>

                            <p className="mt-2 text-gray-500 font-mono text-[16px">
                                {product?.data.description}
                            </p>
                        </div>

                        <div className="mt-4">
                            <hr className="border border-dashed border-gray-300 w-full" />
                            <div className="flex items-center gap-10">
                                <div className="py-3 flex items-center gap-2">
                                    <CarIcon className="size-6 text-gray-500" />
                                    <p className="text-md font-semibold text-gray-500 font-monospace">
                                        Delivery & Return
                                    </p>
                                </div>
                                <div className="py-3 flex items-center gap-2">
                                    <FileQuestionIcon className="size-6 text-gray-500" />
                                    <p className="text-md font-semibold text-gray-500 font-monospace">
                                        Ask a Question
                                    </p>
                                </div>
                            </div>
                            <hr className="border border-dashed border-gray-300 w-full" />
                        </div>

                        <div className="flex items-center gap-3 mt-4">
                            <p className="text-xl text-gray-700 font-bold">
                                Color:
                            </p>
                            <div className="ml-3 flex items-center gap-3">
                                {[
                                    ...new Set(
                                        variants?.variants?.map(
                                            (item) => item?.color_id,
                                        ),
                                    ),
                                ].map((colorIdValue) => {
                                    const color = colors?.colors.find(
                                        (c) =>
                                            Number(c?.id) ===
                                            Number(colorIdValue),
                                    );

                                    return (
                                        <div
                                            className={
                                                colorId === color?.id &&
                                                "border-2 border-orange-600 rounded-full p-1"
                                            }
                                        >
                                            <div
                                                onClick={() =>
                                                    setColorId(color?.id)
                                                }
                                                style={{
                                                    backgroundColor:
                                                        color?.code,
                                                    borderColor: color?.code,
                                                }}
                                                className="w-8 h-8 rounded-full border"
                                            ></div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* size show by color */}
                        <div className="flex items-center gap-3 mt-4">
                            <p className="text-xl text-gray-700 font-bold">
                                Size:
                            </p>
                            <div className="ml-3 flex items-center gap-3">
                                {colorId
                                    ? (() => {
                                          // 1️⃣ Filter by selected color
                                          const variantByColor =
                                              variants?.variants?.filter(
                                                  (c) =>
                                                      Number(c?.color_id) ===
                                                      Number(colorId),
                                              );

                                          // 2️⃣ Extract unique size IDs
                                          const uniqueSizeIds = [
                                              ...new Set(
                                                  variantByColor.map(
                                                      (v) => v?.size_id,
                                                  ),
                                              ),
                                          ];

                                          // 3️⃣ Render unique sizes
                                          return uniqueSizeIds.map(
                                              (usizeId) => {
                                                  const size =
                                                      sizes?.sizes?.find(
                                                          (s) =>
                                                              Number(s?.id) ===
                                                              Number(usizeId),
                                                      );

                                                  return (
                                                      <div
                                                          className={
                                                              sizeId ===
                                                                  size?.id &&
                                                              "border-2 border-orange-600 rounded p-1"
                                                          }
                                                      >
                                                          <div
                                                              onClick={() => {
                                                                  const variant_id =
                                                                      variants?.variants?.find(
                                                                          (i) =>
                                                                              Number(
                                                                                  i?.size_id,
                                                                              ) ===
                                                                              Number(
                                                                                  size?.id,
                                                                              ),
                                                                      ).id;
                                                                  setVariantId(
                                                                      variant_id,
                                                                  );
                                                                  setSizeId(
                                                                      size?.id,
                                                                  );
                                                              }}
                                                              key={usizeId}
                                                              className="bg-white shadow-lg px-3 py-1 rounded font-semibold"
                                                          >
                                                              {size?.code}
                                                          </div>
                                                      </div>
                                                  );
                                              },
                                          );
                                      })()
                                    : // show all sizes when no color selected
                                      [
                                          ...new Set(
                                              variants?.variants?.map(
                                                  (item) => item.size_id,
                                              ),
                                          ),
                                      ].map((usizeId) => {
                                          const size = sizes?.sizes?.find(
                                              (s) =>
                                                  Number(s?.id) ===
                                                  Number(usizeId),
                                          );

                                          return (
                                              <div
                                                  className={
                                                      sizeId === size?.id &&
                                                      "border-2 border-orange-600 rounded p-1"
                                                  }
                                              >
                                                  <div
                                                      onClick={() => {
                                                          const variant_id =
                                                              variants?.variants?.find(
                                                                  (i) =>
                                                                      Number(
                                                                          i?.size_id,
                                                                      ) ===
                                                                      Number(
                                                                          size?.id,
                                                                      ),
                                                              ).id;
                                                          setVariantId(
                                                              variant_id,
                                                          );
                                                          setSizeId(size?.id);
                                                      }}
                                                      key={usizeId}
                                                      className="bg-white shadow-lg px-3 py-1 rounded font-semibold"
                                                  >
                                                      {size?.code}
                                                  </div>
                                              </div>
                                          );
                                      })}
                            </div>
                        </div>

                        <div className="flex items-center gap-3 mt-5 border w-fit border-gray-400 rounded">
                            <button
                                onClick={decrement}
                                className="px-3 py-1 rounded text-lg font-bold"
                            >
                                -
                            </button>

                            <span className="px-4 py-1 rounded text-lg font-semibold">
                                {qty}
                            </span>

                            <button
                                onClick={increment}
                                className="px-3 py-1 rounded text-lg font-bold"
                            >
                                +
                            </button>
                        </div>

                        <div className="flex items-center gap-5 mt-5">
                            <button
                                onClick={() => handelAddToCart()}
                                className="flex gap-3 bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600 rounded"
                            >
                                <ShoppingCartIcon />
                                Add To Cart
                            </button>
                            <button className="flex gap-3 bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600 rounded">
                                Buy Now
                            </button>
                        </div>

                        <div className="flex items-center gap-3 mt-5">
                            <button
                                onClick={() => handelAddWishlist()}
                                type="button"
                                className="flex items-center gap-2 font-semibold text-gray-600 cursor-pointer py-1 px-2"
                            >
                                <Heart />
                                Add To Wishlist
                            </button>
                            <button
                                onClick={() => router.push("/compare")}
                                type="button"
                                className="flex items-center gap-2 font-semibold text-gray-600 cursor-pointer py-1 px-2"
                            >
                                <RefreshCcw />
                                Add To Compare
                            </button>
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                type="button"
                                className="flex items-center gap-2 font-semibold text-gray-600 cursor-pointer py-1 px-2"
                            >
                                <Share2Icon />
                                Share
                            </button>

                            {isOpen && (
                                <ShareModal
                                    productName={product?.data?.name}
                                    onClose={() => setIsOpen(false)}
                                />
                            )}
                        </div>

                        <div className="my-2">
                            <hr className="border border-dashed border-gray-300 w-full" />
                            <div className="my-5">
                                <h5 className="capitalize text-lg font-semibold text-gray-700">
                                    product Info:
                                </h5>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <ul className="list-disc text-gray-600 text-[17px]  list-inside space-y-2 font-medium">
                                            <li className="mt-2">SKU: FAS18</li>
                                            <li>Weight: 140 Gms</li>
                                            <li>Quantity: 60 Items Left</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <ul className="list-disc text-gray-600 text-[17px]  list-inside space-y-2 font-medium">
                                            <li className="mt-2">
                                                Unit: 1 Item
                                            </li>
                                            <li>Stock Status: In Stock</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <hr className="border border-dashed border-gray-300 w-full" />
                        </div>

                        <div className="my-2">
                            <h5 className="capitalize text-lg font-semibold text-gray-700">
                                Delivery Details
                            </h5>

                            <p className="flex mt-2 gap-2 text-gray-600 text-[16px]">
                                <Truck />
                                Your order is likely to reach you within 7 days.
                            </p>
                            <p className="flex mt-2 gap-2 text-gray-600 text-[16px]">
                                <ArrowRightLeftIcon />
                                Hassle free returns within 7 Days.
                            </p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
                >
                    ✕
                </button>
            </div>
        </div>
    );
};
