"use client";
import Breadcrumb from "@/app/components/Common/Breadcrumb";
import { ShippingAddressAdd } from "@/modules/checkout/ui/components/address-add-model";
import { deleteAddress, getAllAddress } from "@/Redux/hook/addressHook";
import {
    changePassword,
    changeProfile,
    checkUser,
    addPhoto,
    baseURL,
} from "@/Redux/hook/authHook";
import { CameraIcon, HomeIcon, MapPin, PhoneIcon, User, Mail, Lock, X, Edit2, Trash2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export const UserProfileViews = () => {
    const [isShippingAddressOpen, setIsShippingAddressOpen] = useState(false);
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { address } = useSelector((state) => state.address);
    const [preview, setPreview] = useState(null);
    const [editProfile, setEditProfile] = useState(false);
    const [editPassword, setEditPassword] = useState(false);
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        if (user?.user) {
            setName(user.user.name || "");
            setEmail(user.user.email || "");
            setPhone(user.user.phone || "");
        }
    }, [user]);

    const getUserImage = () => {
        if (preview) return preview;
        if (user?.user?.image?.path) {
            const path = user.user.image.path;
            if (path.startsWith('http')) return path;
            return `${baseURL.replace('/api', '')}${path.startsWith('/') ? '' : '/'}${path}`;
        }
        return null;
    };

    const userImage = getUserImage();

    useEffect(() => {
        const userId = localStorage.getItem("userId");
        dispatch(checkUser());
        dispatch(getAllAddress(userId));
    }, [dispatch]);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (file) {
            setPreview(URL.createObjectURL(file));
            setIsUploading(true);
            
            const formData = new FormData();
            formData.append('profile_image', file);

            try {
                const res = await dispatch(addPhoto(formData)).unwrap();
                if (res?.status) {
                    toast.success(res?.message);
                    dispatch(checkUser());
                } else {
                    toast.error(res?.message || 'Failed to upload image');
                    setPreview(null);
                }
            } catch (error) {
                toast.error('Failed to upload image');
                setPreview(null);
            } finally {
                setIsUploading(false);
            }
        }
    };

    const handelPassword = async () => {
        if (newPassword === confirmPassword) {
            const data = {
                current_password: oldPassword,
                new_password: newPassword,
                new_password_confirmation: confirmPassword,
            };

            const res = await dispatch(changePassword(data)).unwrap();

            if (res?.status) {
                toast.success(res?.message);
                setEditPassword(false);
                setOldPassword("");
                setNewPassword("");
                setConfirmPassword("");
            }

            if (res?.status === false) {
                toast.error(res?.message);
            }
        } else {
            toast.error("Passwords do not match.");
        }
    };

    const handelProfile = async () => {
        const data = {
            name,
            email,
            phone,
        };

        const res = await dispatch(changeProfile(data)).unwrap();

        if (res?.status) {
            toast.success(res.message);
            setEditProfile(false);
        }

        if (res?.status === false) {
            toast.error(res.message);
        }
    };

    const handleDelete = async (id) => {
        const user_id = localStorage.getItem("userId");
        const res = await dispatch(deleteAddress(id)).unwrap();

        if (res?.status) {
            toast.success(res.message);
            dispatch(getAllAddress(user_id));
        }
    };

    const inputClass = "w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 disabled:bg-slate-50 disabled:text-slate-500";
    const labelClass = "block text-sm font-medium text-slate-700 mb-1";

    return (
        <div>
            <Breadcrumb
                firstValue="User Profile"
                mainValue="Home / Dashboard / User Profile"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-5">
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                        <div className="text-center">
                            <div className="relative w-24 h-24 mx-auto">
                                <div className="w-24 h-24 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden text-slate-600 font-bold text-3xl">
                                    {userImage ? (
                                        <Image
                                            src={userImage}
                                            alt="avatar"
                                            width={96}
                                            height={96}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span>
                                            {user?.user?.name?.charAt(0).toUpperCase() || "U"}
                                        </span>
                                    )}
                                </div>
                                <label className={`absolute bottom-0 right-0 bg-slate-800 text-white p-2 rounded-full cursor-pointer hover:bg-slate-700 transition-colors ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                    {isUploading ? (
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                                    ) : (
                                        <CameraIcon size={16} />
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="hidden"
                                        disabled={isUploading}
                                    />
                                </label>
                            </div>
                            <h3 className="mt-4 text-lg font-semibold text-slate-900">{name || "User"}</h3>
                            <p className="text-sm text-slate-500">{email || "email@example.com"}</p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Profile Information
                            </h3>
                            {!editProfile && (
                                <button
                                    onClick={() => setEditProfile(true)}
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200"
                                >
                                    <Edit2 className="h-4 w-4" />
                                    Edit
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>User Name</label>
                                <input
                                    type="text"
                                    disabled={!editProfile}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className={inputClass}
                                    placeholder="User Name"
                                />
                            </div>
                            <div>
                                <label className={labelClass}>Email Address</label>
                                <input
                                    type="email"
                                    disabled={!editProfile}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={inputClass}
                                    placeholder="Email address"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className={labelClass}>Phone Number</label>
                                <input
                                    type="text"
                                    disabled={!editProfile}
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className={inputClass}
                                    placeholder="Phone number"
                                />
                            </div>
                        </div>

                        {editProfile && (
                            <div className="flex gap-3 mt-4 justify-end">
                                <button
                                    onClick={() => setEditProfile(false)}
                                    className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => handelProfile()}
                                    className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
                                >
                                    Update Profile
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mt-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                <Lock className="h-5 w-5" />
                                Change Password
                            </h3>
                            {!editPassword && (
                                <button
                                    onClick={() => setEditPassword(true)}
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200"
                                >
                                    <Edit2 className="h-4 w-4" />
                                    Change
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className={labelClass}>Current Password</label>
                                <input
                                    type="password"
                                    disabled={!editPassword}
                                    value={oldPassword}
                                    onChange={(e) => setOldPassword(e.target.value)}
                                    className={inputClass}
                                    placeholder="Current password"
                                />
                            </div>
                            <div>
                                <label className={labelClass}>New Password</label>
                                <input
                                    type="password"
                                    disabled={!editPassword}
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className={inputClass}
                                    placeholder="New password"
                                />
                            </div>
                            <div>
                                <label className={labelClass}>Confirm Password</label>
                                <input
                                    type="password"
                                    disabled={!editPassword}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className={inputClass}
                                    placeholder="Confirm password"
                                />
                            </div>
                        </div>

                        {editPassword && (
                            <div className="flex gap-3 mt-4 justify-end">
                                <button
                                    onClick={() => setEditPassword(false)}
                                    className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => handelPassword()}
                                    className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
                                >
                                    Update Password
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="mt-6 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                        <MapPin className="h-5 w-5" />
                        Address Book
                    </h3>
                    <button
                        onClick={() => setIsShippingAddressOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
                    >
                        + Add Address
                    </button>
                </div>

                {isShippingAddressOpen && (
                    <ShippingAddressAdd
                        setIsShippingAddressOpen={setIsShippingAddressOpen}
                        isShippingAddressOpen={isShippingAddressOpen}
                        type="Shipping Address"
                    />
                )}

                {address?.addresses?.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {address.addresses.map((addr, index) => (
                            <div
                                key={index}
                                className="rounded-xl border border-slate-200 p-4 hover:border-slate-300 hover:shadow-md transition-all"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                        <HomeIcon size={16} />
                                        {addr?.address_type === "1" ? "Shipping" : "Billing"}
                                    </span>
                                    {addr?.is_default === "1" && (
                                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                                            Default
                                        </span>
                                    )}
                                </div>

                                <h4 className="font-semibold text-slate-900 capitalize">{name}</h4>

                                <p className="flex items-center gap-2 text-sm text-slate-600 mt-2">
                                    <PhoneIcon size={14} /> {addr.phone}
                                </p>

                                <p className="flex items-start gap-2 text-sm text-slate-600 mt-2">
                                    <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                                    <span>
                                        {addr?.address_line1}, {addr?.address_line2}
                                        <br />
                                        {addr.city} - {addr?.postal_code}, Bangladesh
                                    </span>
                                </p>

                                <div className="flex gap-3 mt-4 pt-3 border-t border-slate-100">
                                    <button className="flex-1 flex items-center justify-center gap-1 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 py-1.5 rounded-lg transition-colors">
                                        <Edit2 className="h-4 w-4" />
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(addr?.id)}
                                        className="flex-1 flex items-center justify-center gap-1 text-sm text-red-500 hover:text-red-600 hover:bg-red-50 py-1.5 rounded-lg transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <MapPin className="h-12 w-12 text-slate-300 mx-auto" />
                        <p className="mt-2 text-slate-500">No addresses added yet</p>
                    </div>
                )}
            </div>
        </div>
    );
};
