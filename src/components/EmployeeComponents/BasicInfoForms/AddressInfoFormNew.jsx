import React, { useState } from 'react';
import InputBox from '../../../widgets/Inputbox/InputBox';
import Dropdown from '../../../widgets/Dropdown/Dropdown';
import Checkbox from '../../../widgets/Checkbox/Checkbox';
import Button from '../../../widgets/Button/Button';
import phoneIcon from '../../../assets/JoinerPortalIcons/phoneIcon.svg';
import styles from './AddressInfoForm.module.css';

const AddressInfoFormNew = () => {
  const [formData, setFormData] = useState({
    permanentAddressSame: false,
    currentAddress: {
      name: '',
      addressLine1: '',
      addressLine2: '',
      addressLine3: '',
      pin: '',
      city: '',
      state: '',
      country: '',
      phone: ''
    },
    permanentAddress: {
      name: '',
      addressLine1: '',
      addressLine2: '',
      addressLine3: '',
      pin: '',
      city: '',
      state: '',
      country: '',
      phone: ''
    }
  });

  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad'];
  const states = ['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Gujarat', 'Rajasthan', 'Uttar Pradesh'];
  const countries = ['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France'];

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleCheckboxChange = (checked) => {
    setFormData(prev => ({
      ...prev,
      permanentAddressSame: checked,
      permanentAddress: checked ? prev.currentAddress : prev.permanentAddress
    }));
  };

  const handleBack = () => {
    console.log('Back button clicked');
  };

  const handleNext = () => {
    console.log('Next button clicked');
  };

  const backIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const nextIcon = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  return (
    <div className={styles.address_form_container}>
      {/* Checkbox Section */}
      <div className={styles.checkbox_section}>
        <Checkbox 
          label="Permanent Address Same as Current Address"
          name="permanentAddressSame"
        />
      </div>

      {/* Current Address Section */}
      <div className={styles.address_grid}>
        <InputBox
          label="Name"
          id="currentName"
          name="currentName"
          placeholder="Enter Name"
          value={formData.currentAddress.name}
          onChange={(e) => handleInputChange('currentAddress', 'name', e.target.value)}
        />
        
        <InputBox
          label="Address Line 1"
          id="currentAddress1"
          name="currentAddress1"
          placeholder="Enter Address Line 1"
          value={formData.currentAddress.addressLine1}
          onChange={(e) => handleInputChange('currentAddress', 'addressLine1', e.target.value)}
        />
        
        <InputBox
          label="Address Line 2"
          id="currentAddress2"
          name="currentAddress2"
          placeholder="Enter Address Line 2"
          value={formData.currentAddress.addressLine2}
          onChange={(e) => handleInputChange('currentAddress', 'addressLine2', e.target.value)}
        />
        
        <InputBox
          label="Address Line 3"
          id="currentAddress3"
          name="currentAddress3"
          placeholder="Enter Address Line 3"
          value={formData.currentAddress.addressLine3}
          onChange={(e) => handleInputChange('currentAddress', 'addressLine3', e.target.value)}
        />
        
        <InputBox
          label="Pin"
          id="currentPin"
          name="currentPin"
          placeholder="Enter Pin"
          value={formData.currentAddress.pin}
          onChange={(e) => handleInputChange('currentAddress', 'pin', e.target.value)}
        />
        
        <Dropdown
          dropdownname="City"
          name="currentCity"
          results={cities}
          value={formData.currentAddress.city}
          onChange={(e) => handleInputChange('currentAddress', 'city', e.target.value)}
        />
        
        <Dropdown
          dropdownname="State"
          name="currentState"
          results={states}
          value={formData.currentAddress.state}
          onChange={(e) => handleInputChange('currentAddress', 'state', e.target.value)}
          disabled={true}
        />
        
        <Dropdown
          dropdownname="Country"
          name="currentCountry"
          results={countries}
          value={formData.currentAddress.country}
          onChange={(e) => handleInputChange('currentAddress', 'country', e.target.value)}
          disabled={true}
        />
        
        <div className={styles.phone_input_wrapper}>
          <label htmlFor="currentPhone">Phone Number</label>
          <div className={styles.phone_input_container}>
            <input
              type="text"
              id="currentPhone"
              name="currentPhone"
              placeholder="Enter phone number"
              value={formData.currentAddress.phone}
              onChange={(e) => handleInputChange('currentAddress', 'phone', e.target.value)}
              className={styles.phone_input}
            />
            <div className={styles.phone_icon}>
              <img src={phoneIcon} alt="Phone" width="16" height="16" />
            </div>
          </div>
        </div>
      </div>

      {/* Permanent Address Section */}
      <div className={styles.section_header}>
        <h3 className={styles.section_title}>Permanent Address</h3>
        <div className={styles.section_divider}></div>
      </div>

      <div className={styles.address_grid}>
        <InputBox
          label="Name"
          id="permanentName"
          name="permanentName"
          placeholder="Enter Name"
          value={formData.permanentAddress.name}
          onChange={(e) => handleInputChange('permanentAddress', 'name', e.target.value)}
          disabled={formData.permanentAddressSame}
        />
        
        <InputBox
          label="Address Line 1"
          id="permanentAddress1"
          name="permanentAddress1"
          placeholder="Enter Address Line 1"
          value={formData.permanentAddress.addressLine1}
          onChange={(e) => handleInputChange('permanentAddress', 'addressLine1', e.target.value)}
          disabled={formData.permanentAddressSame}
        />
        
        <InputBox
          label="Address Line 2"
          id="permanentAddress2"
          name="permanentAddress2"
          placeholder="Enter Address Line 2"
          value={formData.permanentAddress.addressLine2}
          onChange={(e) => handleInputChange('permanentAddress', 'addressLine2', e.target.value)}
          disabled={formData.permanentAddressSame}
        />
        
        <InputBox
          label="Address Line 3"
          id="permanentAddress3"
          name="permanentAddress3"
          placeholder="Enter Address Line 3"
          value={formData.permanentAddress.addressLine3}
          onChange={(e) => handleInputChange('permanentAddress', 'addressLine3', e.target.value)}
          disabled={formData.permanentAddressSame}
        />
        
        <InputBox
          label="Pin"
          id="permanentPin"
          name="permanentPin"
          placeholder="Enter Pin"
          value={formData.permanentAddress.pin}
          onChange={(e) => handleInputChange('permanentAddress', 'pin', e.target.value)}
          disabled={formData.permanentAddressSame}
        />
        
        <Dropdown
          dropdownname="City"
          name="permanentCity"
          results={cities}
          value={formData.permanentAddress.city}
          onChange={(e) => handleInputChange('permanentAddress', 'city', e.target.value)}
          disabled={formData.permanentAddressSame}
        />
        
        <Dropdown
          dropdownname="State"
          name="permanentState"
          results={states}
          value={formData.permanentAddress.state}
          onChange={(e) => handleInputChange('permanentAddress', 'state', e.target.value)}
          disabled={true}
        />
        
        <Dropdown
          dropdownname="Country"
          name="permanentCountry"
          results={countries}
          value={formData.permanentAddress.country}
          onChange={(e) => handleInputChange('permanentAddress', 'country', e.target.value)}
          disabled={true}
        />
        
        <div className={styles.phone_input_wrapper}>
          <label htmlFor="permanentPhone">Phone Number</label>
          <div className={styles.phone_input_container}>
            <input
              type="text"
              id="permanentPhone"
              name="permanentPhone"
              placeholder="Enter phone number"
              value={formData.permanentAddress.phone}
              onChange={(e) => handleInputChange('permanentAddress', 'phone', e.target.value)}
              className={styles.phone_input}
              disabled={formData.permanentAddressSame}
            />
            <div className={styles.phone_icon}>
              <img src={phoneIcon} alt="Phone" width="16" height="16" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className={styles.navigation_buttons}>
        <Button
          buttonname="Back"
          lefticon={backIcon}
          onClick={handleBack}
          variant="secondary"
          width="120px"
        />
        <Button
          buttonname="Next"
          righticon={nextIcon}
          onClick={handleNext}
          variant="primary"
          width="120px"
        />
      </div>
    </div>
  );
};

export default AddressInfoFormNew;
