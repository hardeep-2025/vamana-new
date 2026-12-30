import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import EnquireForm from "../EnquireForm/EnquireForm";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { Dialog } from "@mui/material";
import { useFormContext } from "../../FormContext";

const logo = `${process.env.REACT_APP_API_URL}/assests/images/logo.png`;

const PriceDetailsForm = () => {
  const { isPriceFormOpen, closePriceForm, subTitle, formTitle, buttonText, formId } = useFormContext();

  return (
    <Dialog
      open={isPriceFormOpen}
      onClose={(event, reason) => {
        // Prevent closing when clicking outside or pressing Esc
        if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
          closePriceForm();
        }
      }}
      aria-labelledby="price-list-title"
      aria-modal={undefined}
      className="price_list_popup_dialog"
      sx={{
        "& .MuiDialog-container": {
          "& .MuiPaper-root": {
            width: "100%",
            borderRadius: "8px",
            borderColor: "#fff",
            backgroundColor: "#fff",
            boxShadow: "0px 0px 4px 0px #644630",
          },
        },
      }}
    >
      <div className="price_list_heading_block">
        <img src={logo} alt="Vamana Residences logo" className="form_logo" />
        <button
          type="button"
          onClick={closePriceForm}
          aria-label="Close"
          style={{ background: "none", border: 0, padding: 0 }}
        >
          <FontAwesomeIcon icon={faClose} className="text-2xl cursor-pointer" />
        </button>
      </div>
      <div className="price_list_form_flex">
        <p id="price-list-title" className="price_list_heading">
          {formTitle || "Vamana Residences Exclusive Price List!"}
        </p>
        <p className="price_list_subtext">
          {subTitle || "Explore Comprehensive and Updated Price Information for Vamana Residences"}
        </p>
        <div className="price_list_form_col">
          <EnquireForm
            showSide={true}
            formId={formId || "download"}
            title="Download Price List"
            button={buttonText || "Download Price List"}
          />
        </div>
      </div>
    </Dialog>
  );
};

export default PriceDetailsForm;