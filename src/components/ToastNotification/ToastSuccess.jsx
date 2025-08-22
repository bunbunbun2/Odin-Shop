function ToastSuccess({ data, closeToast, toastProps }) {
    return (
        <>
            <p>{data.message}</p>
            <button onClose={closeToast}>x</button>
        </> 
    );

}

export default ToastSuccess;