import styled from "styled-components";

export const Background = styled.View`
flex:1;
background-color:#f0f4ff;
align-items:center;
justify-content:center;
`


export const Container = styled.KeyboardAvoidingView`
flex:1;
align-items:center;
justify-content:center;
`


export const Logo = styled.Image`
margin-bottom:25px;
`

export const AreaInput = styled.View`
flex-direction:row;
`

export const Input = styled.TextInput`
background-color:#fff;
width:90%;
border-radius:8px;
padding-left:15px;
font-size:16px;
margin-bottom:15px;
`


export const SubmitButton = styled.TouchableOpacity`
background-color:#35aaff;
border-radius:8px;
width:100%;
align-items:center;
justify-content:center;
margin-top:15px;
padding:10px;
`

export const SubmitText = styled.Text`
color:#fff;
font-size:18px;
`

export const Link = styled.TouchableOpacity`
margin-top:15px;
`

export const LinkText = styled.Text`
color:#35aaff;
font-size:16px;
`