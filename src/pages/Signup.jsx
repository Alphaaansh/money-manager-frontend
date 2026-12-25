import {useState} from "react";
import {useNavigate,Link} from "react-router-dom";
import {assets} from "../assets/assets.js";
import Input from "../components/Input.jsx";
import {validateEmail} from "../util/validation.js";
import axiosConfig from "../util/axiosConfig.jsx";
import {API_ENDPOINTS} from "../util/apiEndpoints.js";
import toast from "react-hot-toast";
import { LoaderCircle ,MailCheck} from "lucide-react";
import ProfilePhotoSelector from "../components/ProfilePhotoSelector.jsx";
import uploadProfileImage from "../util/uploadProfileImage.js";

const Signup = () => {
    const [fullName,setFullName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState(null);
    const [isLoading,setIsLoading]=useState(false);
    const [profilePhoto,setProfilePhoto]=useState(null);
    const [showVerifyModal, setShowVerifyModal] = useState(false);

    const navigate=useNavigate();

    const handleSubmit =async (e)=>{
        e.preventDefault();
        let profileImageUrl="";
        setIsLoading(true);

        if (!fullName.trim()){
            setError("Please enter your FullName");
            setIsLoading(false);
            return;
        }

        if (!validateEmail(email)){
            setError("Please enter valid Email");
            setIsLoading(false);
            return;
        }

        if (!password.trim()){
            setError("Please enter your Password");
            setIsLoading(false);
            return;
        }

        setError("");

        //signup api call
        try {

            if (profilePhoto){
                const imageURL=await uploadProfileImage(profilePhoto);
                profileImageUrl=imageURL||"";
            }
            const response=await axiosConfig.post(API_ENDPOINTS.REGISTER,{
                fullName,
                email,
                password,
                profileImageUrl
            })
            if (response.status===200||response.status===201){
                toast.success("Profile Created Successfully. ");
                setShowVerifyModal(true);
            }
        } catch (err){
            console.error('Something went wrong',err);
            setError(err.message);
        }finally {
            setIsLoading(false);
        }
    }

    return(
        <div className={"h-screen w-full relative flex items-center justify-center overflow-hidden"}>
            {/* */}
            <img src={assets.login_background}
                 alt="Background"
                 className="absolute inset-0 w-full h-full object-cover filter blur-sm"
            />

            <div className="relative z-10 w-full max-w-lg px-6">

                <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl p-8 max-h-[90vh] overflow-y-auto" >
                    <h3 className="text-2xl font-semibold text-black text-center mb-2">
                        Create An Account
                    </h3>
                    <p className="text-sm text-slate-700 text-center mb-8">
                        Start tracking your spending by joining with us.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="flex justify-center mb-6">
                            <ProfilePhotoSelector image={profilePhoto} setImage={setProfilePhoto}/>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                            <Input
                                value={fullName}
                                onChange={(e)=> setFullName(e.target.value)}
                                label="fullName"
                                placeholder="Ansh Jha"
                                type="text"
                            />
                            <Input
                                value={email}
                                onChange={(e)=> setEmail(e.target.value)}
                                label="Email Address"
                                placeholder="name@example.com"
                                type="text"
                            />

                            <div className="col-span-2">
                                <Input
                                    value={password}
                                    onChange={(e)=> setPassword(e.target.value)}
                                    label="Password"
                                    placeholder="*********"
                                    type="password"
                                />
                            </div>
                        </div>
                        {error && (
                            <p className="text-red-800 text-sm text-center bg-red-50 p-2 rounded">
                                {error}
                            </p>
                        )}

                        <button disabled={isLoading} className ={`btn-primary w-full py-3 text-lg font-medium flex items-center justify-center gap-2 ${isLoading? 'opacity-60 cursor-not-allowed':''}`} type="submit">
                            {isLoading ?(
                                <>
                                    <LoaderCircle className="animate-spin w-5 h-5"/>
                                    Signing Up...
                                 </>
                            ):(
                                "SIGN UP"
                            )
                            }
                        </button>
                        <p className="text-sm text-slate-800 text-center mt-6">
                            Already have an account?
                            <Link to="/login" className="font-medium text-primary underline hover:text-primary-dark transition-colors">Login</Link>
                        </p>
                    </form>
                </div>
            </div>

            {showVerifyModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 text-center">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                            <MailCheck className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-semibold text-gray-800 mb-2">
                            Verify Your Email
                        </h2>
                        <p className="text-gray-600 text-sm mb-6">
                            We&apos;ve sent a verification link to{" "}
                            <span className="font-medium text-gray-800">{email}</span>.
                            Please click the link in your inbox (or check your spam folder)
                            to activate your account before logging in.
                        </p>
                        <button
                            onClick={() => {
                                setShowVerifyModal(false);
                                navigate("/login");
                            }}
                            className="btn-primary w-full py-2.5 rounded-lg font-medium"
                        >
                            Go to Login
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Signup;