import React from "react";
import axios from "axios";
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast, Bounce } from "react-toastify";

const Manager = () => {
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [pswArray, setPswArray] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const ref = useRef();
  const pswRef = useRef();

  useEffect(() => {
    const getPsw = async () => {
      const passwords = await axios.get("http://localhost:3000/");
      setPswArray(passwords.data);
    };
    getPsw();
  }, []);

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard", {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
  };

  const handleChange = (item) => {
    setForm({ ...form, [item.target.name]: item.target.value });
  };

  const showPsw = () => {
    if (ref.current.src.includes("/images/eyeoff.svg")) {
      ref.current.src = "/images/eye.svg";
      pswRef.current.type = "password";
    } else {
      ref.current.src = "/images/eyeoff.svg";
      pswRef.current.type = "text";
    }
  };

  const savePsw = async () => {
    if (
      form.site.length > 3 &&
      form.password.length > 3 &&
      form.username !== ""
    ) {
      try {
        let res;
        if (editingId) {
          res = await axios.put("http://localhost:3000/", { id: editingId, ...form });
          setPswArray((prev) => prev.map(item => item._id === editingId ? res.data : item));
          toast.success("Password Updated", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
          });
        } else {
          res = await axios.post("http://localhost:3000/", form);
          setPswArray((prev) => [...prev, res.data]);
          toast.success("Password Saved", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
          });
        }
        setForm({ site: "", username: "", password: "" });
        setEditingId(null);
      } catch {
        console.log("Something wrong occured");
      }
    } else {
      toast.error("Something is Incorrect", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    }
  };

   const editPsw = (id) => {
  const selected = pswArray.find((item) => item._id === id);
  setForm(selected);
  setEditingId(id);
};

  const deletePsw = async (id) => {
    let c = confirm("Do you Really want to Delete this Password?");
    if (c) {
      await axios.delete("http://localhost:3000/", { data: { id } });
      setPswArray((prev) => prev.filter((item) => item._id !== id));
      toast.success("Password Deleted", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    }
  };

  return (
    <>

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />

      <div
        className="fixed top-0 left-0 -z-10 min-h-screen w-full bg-slate-950"
        style={{
          backgroundImage: `
      radial-gradient(ellipse 80% 80% at 50% -20%, rgba(16,185,129,0.18), transparent),
      radial-gradient(ellipse 80% 80% at 50% 120%, rgba(16,185,129,0.18), transparent)
    `,
        }}
      >
      </div>
      
      <div className="flex flex-col max-w-[80%] m-auto gap-10 mt-20 text-white">
        <input
          value={form.site}
          name="site"
          onChange={handleChange}
          type="url"
          placeholder="Enter Website Link"
          className=" bg-slate-900  border-emerald-500 hover:border-green-400 text-white border-2 rounded-md h-10"
        />
        <div className="flex justify-between h-10">
          <input
            value={form.username}
            name="username"
            onChange={handleChange}
            type="text"
            placeholder="Enter Username"
            className="bg-slate-900  border-emerald-500 text-white hover:border-green-500 border-2 rounded-md w-[60%] "
          />
          <div className="relative w-[35%]">
            <input
              ref={pswRef}
              value={form.password}
              name="password"
              onChange={handleChange}
              type="password"
              placeholder="Enter Password"
              className="bg-slate-900 border-emerald-500 text-white hover:border-green-500 border-2 rounded-md h-10 w-full "
              required
            />
            <span
              onClick={() => showPsw()}
              className="absolute right-2 top-2 cursor-pointer"
            >
              <img ref={ref} src="/images/eye.svg" alt="" />
            </span>
          </div>
        </div>
        <button
          onClick={savePsw}
          className="gap-3 bg-green-700 hover:hover:bg-emerald-600 rounded-lg flex justify-center items-center w-fit self-center p-2 hover:cursor-pointer font-bold"
        >
          <lord-icon
            src="https://cdn.lordicon.com/efxgwrkc.json"
            trigger="hover"
          ></lord-icon>
          Save Password
        </button>
      </div>

      <div className="min-h-[25vh]">
        <table className="text-white w-[85%] m-auto my-20 overflow-hidden rounded-md">
          <thead className="bg-emerald-600 text-white">
            <tr>
              <th>Website Link</th>
              <th>Username</th>
              <th>Password</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody className="bg-emerald-900/30 hover:bg-emerald-700/30 transition">
            {pswArray.map((item) => {
              return (
                <tr key={item._id}>
                  <td className="text-center w-32">
                    <span className="flex justify-center items-center gap-3">
                      <img
                        onClick={() => copyText(item.site)}
                        className="w-4 cursor-pointer"
                        src="/images/copy.svg"
                        alt="copy logo"
                      />
                      {item.site}
                    </span>
                  </td>

                  <td className="text-center w-32">
                    <span className="flex justify-center items-center gap-3">
                      <img
                        onClick={() => copyText(item.username)}
                        className="w-4 cursor-pointer"
                        src="/images/copy.svg"
                        alt="copy logo"
                      />
                      {item.username}
                    </span>
                  </td>

                  <td className="text-center w-32">
                    <span className="flex justify-center items-center gap-3">
                      <img
                        onClick={() => copyText(item.password)}
                        className="w-4 cursor-pointer"
                        src="/images/copy.svg"
                        alt="copy logo"
                      />
                      {item.password}
                    </span>
                  </td>
                  <td className="text-center w-32">
                    <span className="mx-1">
                      <script src="https://cdn.lordicon.com/lordicon.js"></script>
                      <lord-icon
                        src="https://cdn.lordicon.com/nwfpiryp.json"
                        trigger="hover"
                        onClick={() => editPsw(item._id)}
                      ></lord-icon>
                    </span>
                    <span className="mx-1">
                      <lord-icon
                        src="https://cdn.lordicon.com/xyfswyxf.json"
                        trigger="hover"
                        colors="primary:#e83a30"
                        onClick={() => deletePsw(item._id)}
                      ></lord-icon>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Manager;
